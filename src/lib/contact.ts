export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot: real visitors never see or fill this. */
  website?: string;
}

export type ContactErrors = Partial<Record<keyof Omit<ContactInput, "website">, string>>;

export const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared by the form and the route handler so both apply the same rules. */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Name must be under ${LIMITS.name} characters.`;

  if (!email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = "Please enter a valid email address.";

  if (!subject) errors.subject = "Please add a subject.";
  else if (subject.length > LIMITS.subject) errors.subject = `Subject must be under ${LIMITS.subject} characters.`;

  if (message.length < 10) errors.message = "Please write a message of at least 10 characters.";
  else if (message.length > LIMITS.message) errors.message = `Message must be under ${LIMITS.message} characters.`;

  return errors;
}
