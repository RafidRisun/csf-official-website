export const contactFieldLimits = {
  fullName: 120,
  email: 254,
  phone: 50,
  subject: 200,
  message: 10000,
} as const;

export type ContactField = keyof typeof contactFieldLimits;
export type ContactFormValues = Record<ContactField, string>;
export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: ContactFormValues;
};

export const emptyContactValues: ContactFormValues = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};
