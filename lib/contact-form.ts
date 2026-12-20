export type ContactValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  services: string[];
  message: string;
};

export type ContactField = keyof ContactValues;

export type ContactErrors = Partial<Record<ContactField, string>>;

export const messageLimit = 1000;

export const emptyContact: ContactValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  services: [],
  message: "",
};

const namePattern = /^[\p{L}][\p{L}\s.'-]*$/u;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^\+?[\d\s()-]{7,20}$/;

function checkName(value: string) {
  const name = value.trim();

  if (!name) {
    return "Please tell us your name.";
  }

  if (name.length < 2 || name.length > 60) {
    return "Use between 2 and 60 characters.";
  }

  if (!namePattern.test(name)) {
    return "Use letters only, without numbers or symbols.";
  }

  return undefined;
}

function checkEmail(value: string) {
  const email = value.trim();

  if (!email) {
    return "Please add your email so we can send the plan.";
  }

  if (email.length > 120 || !emailPattern.test(email)) {
    return "This email does not look right, for example name@company.com.";
  }

  return undefined;
}

function checkPhone(value: string) {
  const phone = value.trim();

  if (!phone) {
    return undefined;
  }

  const digits = phone.replace(/\D/g, "");

  if (!phonePattern.test(phone) || digits.length < 7 || digits.length > 15) {
    return "Use a full number with country code, for example +971 50 123 4567.";
  }

  return undefined;
}

function checkCompany(value: string) {
  if (value.trim().length > 100) {
    return "Keep this under 100 characters.";
  }

  return undefined;
}

function checkServices(value: string[]) {
  if (value.length === 0) {
    return "Pick at least one area so we know where to start.";
  }

  return undefined;
}

function checkMessage(value: string) {
  const message = value.trim();

  if (message.length < 10) {
    return "A sentence or two about your goals helps us prepare.";
  }

  if (message.length > messageLimit) {
    return `Keep the message under ${messageLimit} characters.`;
  }

  return undefined;
}

export function validateField(field: ContactField, values: ContactValues) {
  const checks: Record<ContactField, () => string | undefined> = {
    name: () => checkName(values.name),
    company: () => checkCompany(values.company),
    email: () => checkEmail(values.email),
    phone: () => checkPhone(values.phone),
    services: () => checkServices(values.services),
    message: () => checkMessage(values.message),
  };

  return checks[field]();
}

export const fieldOrder: ContactField[] = ["name", "company", "email", "phone", "services", "message"];

export function validateContact(values: ContactValues) {
  const errors: ContactErrors = {};

  fieldOrder.forEach((field) => {
    const error = validateField(field, values);

    if (error) {
      errors[field] = error;
    }
  });

  return errors;
}

export function buildWhatsAppMessage(values: ContactValues) {
  const lines = ["Hi Taqnex, I'd like a free strategy call.", "", `Name: ${values.name.trim()}`];

  if (values.company.trim()) {
    lines.push(`Business: ${values.company.trim()}`);
  }

  lines.push(`Email: ${values.email.trim()}`);

  if (values.phone.trim()) {
    lines.push(`Phone: ${values.phone.trim()}`);
  }

  lines.push(`Interested in: ${values.services.join(", ")}`, "", values.message.trim());

  return lines.join("\n");
}
