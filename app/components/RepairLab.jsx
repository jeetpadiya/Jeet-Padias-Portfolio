"use client";

import { useState } from "react";

const demos = {
  layout: {
    label: "Layout",
    file: "Checkout.tsx",
    fixedCode: "flex-wrap: wrap;\nmin-width: 0;",
    brokenCode: "flex-wrap: nowrap;\nmin-width: 420px;",
    fixedDetail: "Responsive layout restored",
    brokenDetail: "Horizontal overflow detected",
    Preview({ fixed }) {
      return (
        <>
          <div className="mock-top">
            <span>Checkout</span>
            <small>Mobile layout</small>
          </div>
          <div className="mock-body">
            <div className="mock-caption">Order summary</div>
            <div className="mini-row">
              <div className="mini-block"></div>
              <span style={{ fontSize: ".8rem", fontWeight: 700 }}>$49.00</span>
            </div>
            <div className="mini-row">
              <div className="mini-block" style={{ width: "42%" }}></div>
              <span style={{ fontSize: ".8rem", color: "#657d72" }}>
                Shipping
              </span>
            </div>
            <div className="mini-row">
              <div style={{ fontSize: ".82rem", fontWeight: 700 }}>
                Total · $49.00
              </div>
              <span className="mini-btn">Continue</span>
            </div>
          </div>
          <div className="mock-footer">
            {fixed
              ? "✓ Layout fits the viewport"
              : "! Content overflows on small screens"}
          </div>
        </>
      );
    },
  },
  form: {
    label: "Form",
    file: "ContactForm.tsx",
    fixedCode:
      'if (!isValidEmail(email)) {\n  setError("Enter a valid email.");\n  return;\n}',
    brokenCode: "// No email validation\nsubmitForm({ email });",
    fixedDetail: "Invalid input gets helpful feedback",
    brokenDetail: "Invalid email accepted",
    Preview({ fixed }) {
      return (
        <>
          <div className="mock-top">
            <span>Create account</span>
            <small>Validation</small>
          </div>
          <div className="mock-body">
            <div className="form-demo">
              <span className="mock-caption">Email address</span>
              <div className={fixed ? "demo-input invalid" : "demo-input"}>
                alex@
              </div>
              {fixed ? (
                <span className="helper-error">
                  Enter a valid email address.
                </span>
              ) : (
                <span style={{ height: 15 }}></span>
              )}
              <span className="fake-submit">Create account</span>
            </div>
          </div>
          <div className="mock-footer">
            {fixed
              ? "✓ Invalid input is blocked"
              : "! Invalid input reaches submission"}
          </div>
        </>
      );
    },
  },
  api: {
    label: "API states",
    file: "useProducts.ts",
    fixedCode:
      "catch (error) { setError(error); }\nfinally { setLoading(false); }",
    brokenCode: "setLoading(true);\nawait fetchProducts();",
    fixedDetail: "Failure state handled gracefully",
    brokenDetail: "Request failure leaves a hanging loader",
    Preview({ fixed }) {
      return (
        <>
          <div className="mock-top">
            <span>Product list</span>
            <small>Network error</small>
          </div>
          <div className="mock-body">
            <div className="loading-demo">
              {fixed ? (
                <>
                  <span className="alert-symbol">!</span>
                  <b>Could not load products</b>
                  <p>Check your connection and try again.</p>
                  <span className="mini-btn">Try again</span>
                </>
              ) : (
                <>
                  <span className="spinner"></span>
                  <b>Loading products…</b>
                  <p>The request has already failed.</p>
                </>
              )}
            </div>
          </div>
          <div className="mock-footer">
            {fixed
              ? "✓ Clear error and recovery state"
              : "! Loading never finishes"}
          </div>
        </>
      );
    },
  },
};
export default function RepairLab() {
  const [issue, setIssue] = useState("layout");
  const [fixed, setFixed] = useState(true);
  const { Preview, file, fixedCode, brokenCode, fixedDetail, brokenDetail } =
    demos[issue];

  return (
    <div
      className="demo"
      role="group"
      aria-label="Interactive examples of common frontend bugs"
    >
      <div className="demo-top">
        <div className="file">
          <span className="terminal-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Frontend repair lab</span>
        </div>
        <div className="tag">Interactive demo</div>
      </div>
      <div
        className="issue-tabs"
        role="group"
        aria-label="Choose a bug example"
      >
        {Object.entries(demos).map(([id, demo]) => (
          <button
            key={id}
            type="button"
            data-issue={id}
            aria-pressed={issue === id}
            onClick={() => {
              setIssue(id);
              setFixed(true);
            }}
          >
            {demo.label}
          </button>
        ))}
      </div>
      <div
        className="seg"
        role="group"
        aria-label="Compare before and after fixes"
      >
        <button
          id="before"
          aria-pressed={!fixed}
          type="button"
          onClick={() => setFixed(false)}
        >
          Before fix
        </button>
        <button
          id="after"
          aria-pressed={fixed}
          type="button"
          onClick={() => setFixed(true)}
        >
          After fix
        </button>
      </div>
      <div
        id="mock"
        className={`mock ${issue === "layout" ? "layout-demo" : ""} ${fixed ? "" : "broken"}`}
      >
        <Preview fixed={fixed} />
      </div>
      <div className={fixed ? "code-repair" : "code-repair is-broken"}>
        <div className="code-repair-head">
          <span id="code-file">{file}</span>
          <span id="code-label">{fixed ? "Fixed" : "Issue"}</span>
        </div>
        <pre id="code-example">{fixed ? fixedCode : brokenCode}</pre>
      </div>
      <div className="demo-bottom">
        <span id="demo-detail" role="status">
          {fixed ? fixedDetail : brokenDetail}
        </span>
        <span>Example, not client work</span>
      </div>
    </div>
  );
}
