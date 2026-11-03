"use server";

import { randomUUID } from "node:crypto";
import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "@/sanity/lib/config";
import {
  contactFieldLimits,
  emptyContactValues,
  type ContactField,
  type ContactFormState,
} from "@/lib/contact-form";

export async function submitContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const success: ContactFormState = {
    status: "success",
    message: "Thank you! Your message has been sent to our team.",
  };
  // Bots tend to fill this field, which is hidden from visitors.
  if (formData.getAll("website").some((value) => value !== "")) return success;

  const values = { ...emptyContactValues };
  const normalized = { ...emptyContactValues };
  const errors: NonNullable<ContactFormState["errors"]> = {};
  const labels: Record<ContactField, string> = {
    fullName: "Full name",
    email: "Email address",
    phone: "Phone number",
    subject: "Subject",
    message: "Message",
  };
  for (const field of Object.keys(contactFieldLimits) as ContactField[]) {
    const entries = formData.getAll(field);
    if (field === "phone" && entries.length === 0) continue;
    if (entries.length !== 1 || typeof entries[0] !== "string") {
      errors[field] = `Enter a valid ${labels[field].toLowerCase()}.`;
      continue;
    }
    values[field] = entries[0];
    normalized[field] = entries[0].trim();
    if (field !== "phone" && !normalized[field]) {
      errors[field] = `${labels[field]} is required.`;
    } else if (values[field].length > contactFieldLimits[field]) {
      errors[field] =
        `${labels[field]} must be ${contactFieldLimits[field]} characters or fewer.`;
    }
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (Object.keys(errors).length) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
      values,
    };
  }

  const token = process.env.SANITY_API_WRITE_TOKEN?.trim();
  if (!token) {
    return {
      status: "error",
      message:
        "Messaging is temporarily unavailable. Please contact us using the email or phone number below.",
      values,
    };
  }

  try {
    const client = createClient({
      projectId,
      dataset,
      apiVersion,
      token,
      useCdn: false,
      maxRetries: 0,
      timeout: 10000,
    });
    await client.create({
      // Dotted IDs require authentication, including in a public dataset.
      // Never remove this prefix or include personal data in document IDs.
      _id: `contactSubmissions.${randomUUID()}`,
      _type: "contactSubmission",
      ...normalized,
      submittedAt: new Date().toISOString(),
    });
    return success;
  } catch {
    return {
      status: "error",
      message:
        "Your message could not be sent. Please try again or contact us using the details below.",
      values,
    };
  }
}
