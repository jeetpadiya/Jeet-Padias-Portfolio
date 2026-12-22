import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { Collection, MongoClient } from "mongodb";
import { POST } from "../app/api/contact/route.js";
import { limits } from "../lib/enquiry.js";

// Exercise the real driver up to insertOne without connecting to a live database.
process.env.MONGODB_URI = "mongodb://127.0.0.1:27017";
delete process.env.MONGODB_DB;

beforeEach((t) => {
  t.mock.method(MongoClient.prototype, "connect", async function () {
    return this;
  });
});

const valid = {
  name: "  Test Client  ",
  email: "client@example.com",
  service: "Bug fixing",
  message: "  Fix the mobile layout.  ",
};

function submit(body, type = "application/json") {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": type },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

test("a failed connection does not block the next enquiry on a warm server", async (t) => {
  t.mock.method(console, "error", () => {});
  const connect = MongoClient.prototype.connect.mock;
  connect.mockImplementationOnce(async () => {
    throw Object.assign(new Error("Initial connection failed"), {
      name: "MongoServerSelectionError",
    });
  });
  const insert = t.mock.method(Collection.prototype, "insertOne", async () => ({
    acknowledged: true,
  }));

  assert.equal((await submit(valid)).status, 503);
  assert.equal(insert.mock.callCount(), 0);
  assert.equal((await submit(valid)).status, 201);
  assert.equal(connect.callCount(), 2);
  assert.equal(connect.calls[0].this, connect.calls[1].this);
  assert.equal(insert.mock.callCount(), 1);
});

test("saves only the expected fields in portfolio.enquiries", async (t) => {
  const insert = t.mock.method(Collection.prototype, "insertOne", async () => ({
    acknowledged: true,
  }));
  const response = await submit({
    ...valid,
    projectLink: "https://example.com",
    _id: "ignored",
  });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(insert.mock.callCount(), 1);
  const call = insert.mock.calls[0];
  assert.equal(call.this.namespace, "portfolio.enquiries");
  const [document] = call.arguments;
  assert.ok(document.createdAt instanceof Date);
  assert.deepEqual(document, {
    name: "Test Client",
    email: valid.email,
    service: valid.service,
    message: "Fix the mobile layout.",
    projectLink: "https://example.com",
    createdAt: document.createdAt,
  });
});

test("a project link is optional", async (t) => {
  t.mock.method(Collection.prototype, "insertOne", async () => ({
    acknowledged: true,
  }));
  assert.equal((await submit(valid)).status, 201);
});

test("logs nested network codes without exposing database details", async (t) => {
  const log = t.mock.method(console, "error", () => {});
  const cause = Object.assign(new Error("private host"), { code: "ETIMEDOUT" });
  const networkError = new Error("private connection details", { cause });
  t.mock.method(Collection.prototype, "insertOne", async () => {
    throw Object.assign(new Error("private URI", { cause: networkError }), {
      name: "MongoServerSelectionError",
    });
  });
  const response = await submit({
    ...valid,
    service: "n8n automation",
    projectLink: "",
    message: "add",
  });
  assert.equal(response.status, 503);
  const args = log.mock.calls[0].arguments;
  assert.equal(args[1].code, "ETIMEDOUT");
  assert.doesNotMatch(JSON.stringify(args), /private|client@example/);
  assert.doesNotMatch(await response.text(), /ETIMEDOUT|private/);
});

test("invalid enquiries never reach MongoDB", async (t) => {
  const insert = t.mock.method(Collection.prototype, "insertOne", async () => ({
    acknowledged: true,
  }));
  for (const invalid of [
    { name: " " },
    { email: "test@" },
    { email: { $gt: "" } },
    { message: "   " },
    { service: "Unknown" },
    { projectLink: "javascript:alert(1)" },
    { projectLink: 42 },
    { message: "a".repeat(limits.message + 1) },
  ]) {
    assert.equal((await submit({ ...valid, ...invalid })).status, 400);
  }
  assert.equal((await submit("{")).status, 400);
  assert.equal((await submit(null)).status, 400);
  assert.equal((await submit(valid, "text/plain")).status, 415);
  assert.equal(insert.mock.callCount(), 0);
});

test("database errors are not exposed or reported as success", async (t) => {
  t.mock.method(console, "error", () => {});
  const insert = t.mock.method(Collection.prototype, "insertOne", async () => {
    throw new Error("sensitive details");
  });
  const response = await submit(valid);
  assert.equal(response.status, 503);
  assert.doesNotMatch(await response.text(), /sensitive details/);
  insert.mock.mockImplementation(async () => ({ acknowledged: false }));
  assert.equal((await submit(valid)).status, 503);
});
