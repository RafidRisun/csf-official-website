import { defineField, defineType } from "sanity";
import { contactFieldLimits } from "../../lib/contact-form";

export const contactSubmission = defineType({
  name: "contactSubmission",
  title: "Contact submission",
  type: "document",
  description:
    "Messages received through Stay Connected. Visible only to authenticated Sanity users.",
  fields: [
    defineField({
      name: "fullName",
      title: "Full name",
      type: "string",
      readOnly: true,
      validation: (rule) => rule.required().max(contactFieldLimits.fullName),
    }),
    defineField({
      name: "email",
      title: "Email address",
      type: "string",
      readOnly: true,
      validation: (rule) =>
        rule.required().email().max(contactFieldLimits.email),
    }),
    defineField({
      name: "phone",
      title: "Phone number",
      type: "string",
      readOnly: true,
      validation: (rule) => rule.max(contactFieldLimits.phone),
    }),
    defineField({
      name: "subject",
      title: "Subject",
      type: "string",
      readOnly: true,
      validation: (rule) => rule.required().max(contactFieldLimits.subject),
    }),
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 10,
      readOnly: true,
      validation: (rule) => rule.required().max(contactFieldLimits.message),
    }),
    defineField({
      name: "submittedAt",
      title: "Received at",
      type: "datetime",
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "newestFirst",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "subject", name: "fullName", email: "email" },
    prepare: ({ title, name, email }) => ({
      title,
      subtitle: `${name} · ${email}`,
    }),
  },
});
