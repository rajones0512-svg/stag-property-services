import { business, minimumChargeLabel } from "@/config/business";

export const preferredContactOptions = [
  { value: "phone", label: "Phone call" },
  { value: "text", label: "Text message" },
  { value: "email", label: "Email" },
  { value: "facebook", label: "Facebook message" },
] as const;

export type PreferredContact = (typeof preferredContactOptions)[number]["value"];

export type QuoteInput = {
  name: string;
  contact: string;
  town: string;
  project: string;
  preferred: PreferredContact;
};

export type QuoteField = keyof QuoteInput;

export type QuoteErrors = Partial<Record<QuoteField, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function preferredLabel(value: PreferredContact): string {
  return (
    preferredContactOptions.find((option) => option.value === value)?.label ??
    value
  );
}

export function prepareQuote(
  raw: {
    name: string;
    contact: string;
    town: string;
    project: string;
    preferred: string;
  },
): { ok: true; summary: string; value: QuoteInput } | { ok: false; errors: QuoteErrors } {
  const name = raw.name.trim().replace(/\s+/g, " ");
  const contact = raw.contact.trim();
  const town = raw.town.trim().replace(/\s+/g, " ");
  const project = raw.project.trim().replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
  const preferred = raw.preferred.trim();

  const errors: QuoteErrors = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter your name.";
  }

  const digits = contact.replace(/\D/g, "");
  const contactOk = EMAIL.test(contact) || (digits.length >= 7 && digits.length <= 15);
  if (!contact || contact.length > 120 || !contactOk) {
    errors.contact = "Enter a phone number or email so Ben can reach you.";
  }

  if (town.length < 2 || town.length > 80) {
    errors.town = "Choose your town or area in Lawrence County.";
  }

  if (project.length < 10 || project.length > 2000) {
    errors.project = "Describe the project in at least a sentence.";
  }

  const preferredMatch = preferredContactOptions.find(
    (option) => option.value === preferred,
  );
  if (!preferredMatch) {
    errors.preferred = "Choose how you would like Ben to reach you.";
  }

  if (Object.keys(errors).length > 0 || !preferredMatch) {
    return { ok: false, errors };
  }

  const value: QuoteInput = {
    name,
    contact,
    town,
    project,
    preferred: preferredMatch.value,
  };

  const summary = [
    `Free quote request — ${business.name}`,
    "",
    `Name: ${value.name}`,
    `Phone or email: ${value.contact}`,
    `Town / area: ${value.town}`,
    `Preferred contact: ${preferredLabel(value.preferred)}`,
    "",
    "Project:",
    value.project,
    "",
    "---",
    `Licensed handyman · Lawrence County, TN`,
    minimumChargeLabel(),
    "Quotes are free. This note was prepared on the website and was not sent automatically.",
  ].join("\n");

  return { ok: true, summary, value };
}
