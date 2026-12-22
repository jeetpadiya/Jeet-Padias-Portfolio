export const services = [
  "Bug fixing",
  "Figma to frontend",
  "n8n automation",
  "Full-stack & API development",
  "Other / ongoing support",
];

export const limits = {
  name: 100,
  email: 254,
  projectLink: 2048,
  message: 5000,
};

export function validateEnquiry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Invalid enquiry." };
  }

  const { name, email, service, projectLink = "", message } = input;
  const fields = { name, email, projectLink, message };
  for (const key of Object.keys(fields)) {
    const value = fields[key];
    if (typeof value !== "string" || value.length > limits[key]) {
      return { error: "Check the form fields and their lengths." };
    }
    fields[key] = value.trim();
  }

  if (!fields.name || !fields.message) {
    return { error: "Please include your name and project details." };
  }
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(fields.email)) {
    return { error: "Enter a valid email address." };
  }
  if (!services.includes(service)) {
    return { error: "Please select a service." };
  }
  if (
    fields.projectLink &&
    (!/^https?:\/\//i.test(fields.projectLink) ||
      !URL.canParse(fields.projectLink))
  ) {
    return {
      error:
        "Enter a website or design link starting with https:// or http://.",
    };
  }

  return { enquiry: { ...fields, service } };
}
