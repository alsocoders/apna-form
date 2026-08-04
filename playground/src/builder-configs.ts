import { z } from "zod"
import type {
  ApnaFormColumns,
  ApnaFormFieldConfig,
  ApnaFormDefaultUploadProps,
} from "@alsocoder/apna-form"
import type { ApnaUploadFn } from "@alsocoder/apna-upload"

import { mockUpload } from "./mock-upload"

const countries = [
  { value: "IN", label: "India" },
  { value: "US", label: "United States" },
  { value: "UK", label: "United Kingdom" },
]

const roles = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
]

const accountTypes = [
  { value: "individual", label: "Individual" },
  { value: "business", label: "Business" },
]

const dateRangeSchema = z.object({
  from: z.string(),
  to: z.string(),
})

export type BuilderExample = {
  id: string
  title: string
  description: string
  columns: ApnaFormColumns
  schema: z.ZodTypeAny
  defaultValues: Record<string, unknown>
  config: ApnaFormFieldConfig[]
  upload?: ApnaUploadFn
  defaultUploadProps?: ApnaFormDefaultUploadProps
  transformUploadResult?: (result: unknown, file: File) => unknown
}

/** Blog / CMS style entry with visual + HTML editors */
export const contentEntryExample: BuilderExample = {
  id: "content-entry",
  title: "Content entry",
  description:
    "Input, select, date, and two editors (visual-only + HTML toggle). Tests editor lazy-load and full-width editor rows.",
  columns: { default: 1, md: 2, lg: 3 },
  schema: z.object({
    title: z.string().min(2, "Title is required"),
    role: z.string().min(1, "Select a role"),
    startDate: z.string().min(1, "Select start date"),
    description: z.string().optional(),
    htmlBody: z.string().optional(),
  }),
  defaultValues: {
    title: "",
    role: "",
    startDate: "",
    description: "",
    htmlBody: "",
  },
  config: [
    {
      type: "input",
      name: "title",
      label: "Title",
      colSpan: { default: 12, md: 8 },
      props: { required: true },
    },
    {
      type: "select",
      name: "role",
      label: "Role",
      colSpan: { default: 12, md: 4 },
      props: { options: roles, placeholder: "Select role", required: true },
    },
    {
      type: "date",
      name: "startDate",
      label: "Start date",
      props: { required: true },
    },
    {
      type: "editor",
      name: "description",
      label: "Description (visual)",
    },
    {
      type: "editor",
      name: "htmlBody",
      label: "HTML body (Visual / HTML toggle)",
      props: { enableHtmlMode: true },
    },
  ],
}

/** Standard profile form — core field types */
export const profileExample: BuilderExample = {
  id: "profile",
  title: "User profile",
  description:
    "Input, email format, phone, select, date, and textarea. Good smoke test for connected fields.",
  columns: { default: 1, md: 2 },
  schema: z.object({
    fullName: z.string().min(2, "Name is required"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().min(10, "Enter a valid phone number"),
    country: z.string().min(1, "Select a country"),
    dob: z.string().min(1, "Select date of birth"),
    bio: z.string().optional(),
  }),
  defaultValues: {
    fullName: "",
    email: "",
    phone: "",
    country: "",
    dob: "",
    bio: "",
  },
  config: [
    {
      type: "input",
      name: "fullName",
      label: "Full name",
      colSpan: { default: 12, md: 6 },
      props: { required: true },
    },
    {
      type: "input",
      name: "email",
      label: "Email",
      colSpan: { default: 12, md: 6 },
      props: { format: "email", required: true },
    },
    {
      type: "input",
      name: "phone",
      label: "Phone",
      colSpan: { default: 12, md: 6 },
      props: { format: "phone-india", required: true },
    },
    {
      type: "select",
      name: "country",
      label: "Country",
      colSpan: { default: 12, md: 6 },
      props: {
        options: countries,
        placeholder: "Select country",
        required: true,
      },
    },
    {
      type: "date",
      name: "dob",
      label: "Date of birth",
      colSpan: { default: 12, md: 6 },
      props: { required: true },
    },
    {
      type: "textarea",
      name: "bio",
      label: "Bio",
      colSpan: { default: 12 },
      props: { rows: 4, placeholder: "Short bio…" },
    },
  ],
}

/** Event booking — date, range, and datetime pickers */
export const eventBookingExample: BuilderExample = {
  id: "event-booking",
  title: "Event booking",
  description:
    "Date, date range, and datetime fields together. Tests all ApnaDatePicker variants in one form.",
  columns: { default: 1, md: 2, lg: 2 },
  schema: z.object({
    eventName: z.string().min(2, "Event name is required"),
    venue: z.string().min(1, "Venue is required"),
    eventDate: z.string().min(1, "Select event date"),
    eventWindow: dateRangeSchema.refine(
      (range) => range.from && range.to,
      "Select start and end dates"
    ),
    registrationDeadline: z.string().min(1, "Select registration deadline"),
    capacity: z.string().min(1, "Enter capacity"),
  }),
  defaultValues: {
    eventName: "",
    venue: "",
    eventDate: "",
    eventWindow: { from: "", to: "" },
    registrationDeadline: "",
    capacity: "",
  },
  config: [
    {
      type: "input",
      name: "eventName",
      label: "Event name",
      colSpan: { default: 12, md: 8 },
      props: { required: true },
    },
    {
      type: "input",
      name: "capacity",
      label: "Capacity",
      colSpan: { default: 12, md: 4 },
      props: { format: "digits", maxLength: 5, required: true },
    },
    {
      type: "input",
      name: "venue",
      label: "Venue",
      colSpan: { default: 12 },
      props: { required: true },
    },
    {
      type: "date",
      name: "eventDate",
      label: "Event date",
      colSpan: { default: 12, md: 6 },
      props: { required: true },
    },
    {
      type: "dateRange",
      name: "eventWindow",
      label: "Event window",
      colSpan: { default: 12, md: 6 },
      props: { required: true },
    },
    {
      type: "datetime",
      name: "registrationDeadline",
      label: "Registration deadline",
      colSpan: { default: 12 },
      props: { required: true },
    },
  ],
}

/** Every builder field type in one config */
export const allFieldTypesExample: BuilderExample = {
  id: "all-field-types",
  title: "All field types",
  description:
    "input, textarea, select, date, dateRange, datetime, otp, upload, media, and editor (with HTML mode). Use to verify each builder renderer.",
  columns: { default: 1, md: 2 },
  upload: mockUpload,
  schema: z.object({
    name: z.string().min(1, "Name is required"),
    resume: z.string().optional(),
    avatar: z.string().optional(),
    notes: z.string().optional(),
    country: z.string().min(1, "Select a country"),
    birthDate: z.string().min(1, "Select birth date"),
    vacation: dateRangeSchema,
    meetingAt: z.string().min(1, "Select meeting time"),
    verificationCode: z.string().length(6, "Enter 6-digit code"),
    summary: z.string().optional(),
    rawHtml: z.string().optional(),
  }),
  defaultValues: {
    name: "",
    resume: "",
    avatar: "",
    notes: "",
    country: "",
    birthDate: "",
    vacation: { from: "", to: "" },
    meetingAt: "",
    verificationCode: "",
    summary: "",
    rawHtml: "",
  },
  config: [
    {
      type: "input",
      name: "name",
      label: "Name",
      colSpan: { default: 12, md: 6 },
      props: { required: true },
    },
    {
      type: "select",
      name: "country",
      label: "Country",
      colSpan: { default: 12, md: 6 },
      props: {
        options: countries,
        placeholder: "Select country",
        required: true,
      },
    },
    {
      type: "upload",
      name: "resume",
      label: "Resume",
      props: { accept: ".pdf,.doc,.docx", maxSize: 5 * 1024 * 1024 },
    },
    {
      type: "media",
      name: "avatar",
      label: "Avatar",
      props: { folder: "misc" },
    },
    {
      type: "textarea",
      name: "notes",
      label: "Notes",
      colSpan: { default: 12 },
      props: { rows: 3 },
    },
    {
      type: "date",
      name: "birthDate",
      label: "Birth date",
      colSpan: { default: 12, md: 4 },
      props: { required: true },
    },
    {
      type: "dateRange",
      name: "vacation",
      label: "Vacation range",
      colSpan: { default: 12, md: 4 },
    },
    {
      type: "datetime",
      name: "meetingAt",
      label: "Meeting at",
      colSpan: { default: 12, md: 4 },
      props: { required: true },
    },
    {
      type: "otp",
      name: "verificationCode",
      label: "Verification code",
      colSpan: { default: 12 },
      props: { length: 6, required: true },
    },
    {
      type: "editor",
      name: "summary",
      label: "Summary (visual)",
    },
    {
      type: "editor",
      name: "rawHtml",
      label: "Raw HTML",
      props: { enableHtmlMode: true },
    },
  ],
}

/** Responsive 12-column grid — colSpan overrides */
export const responsiveGridExample: BuilderExample = {
  id: "responsive-grid",
  title: "Responsive grid",
  description:
    "12-column layout with mixed colSpan per breakpoint. Resize the window to test default / md / lg columns.",
  columns: { default: 1, sm: 2, md: 3, lg: 4 },
  schema: z.object({
    fieldA: z.string().min(1, "Required"),
    fieldB: z.string().min(1, "Required"),
    fieldC: z.string().min(1, "Required"),
    fieldD: z.string().min(1, "Required"),
    fieldE: z.string().min(1, "Required"),
    fieldF: z.string().min(1, "Required"),
    fieldG: z.string().optional(),
    fieldH: z.string().optional(),
  }),
  defaultValues: {
    fieldA: "",
    fieldB: "",
    fieldC: "",
    fieldD: "",
    fieldE: "",
    fieldF: "",
    fieldG: "",
    fieldH: "",
  },
  config: [
    {
      type: "input",
      name: "fieldA",
      label: "A — full on mobile, 8 cols on md",
      colSpan: { default: 12, md: 8 },
      props: { required: true },
    },
    {
      type: "input",
      name: "fieldB",
      label: "B — 4 cols on md",
      colSpan: { default: 12, md: 4 },
      props: { required: true },
    },
    {
      type: "input",
      name: "fieldC",
      label: "C — half width on sm+",
      colSpan: { default: 12, sm: 6 },
      props: { required: true },
    },
    {
      type: "input",
      name: "fieldD",
      label: "D — half width on sm+",
      colSpan: { default: 12, sm: 6 },
      props: { required: true },
    },
    {
      type: "input",
      name: "fieldE",
      label: "E — third on md",
      colSpan: { default: 12, md: 4 },
      props: { required: true },
    },
    {
      type: "input",
      name: "fieldF",
      label: "F — third on md",
      colSpan: { default: 12, md: 4 },
      props: { required: true },
    },
    {
      type: "input",
      name: "fieldG",
      label: "G — third on md",
      colSpan: { default: 12, md: 4 },
    },
    {
      type: "textarea",
      name: "fieldH",
      label: "H — always full width",
      colSpan: { default: 12 },
      props: { rows: 2 },
    },
  ],
}

/** Declarative showWhen inside builder config */
export const conditionalExample: BuilderExample = {
  id: "conditional",
  title: "Conditional fields",
  description:
    "Builder config with showWhen — company fields appear only for business accounts; PIN only for India.",
  columns: { default: 1, md: 2 },
  schema: z.object({
    accountType: z.string().min(1, "Select account type"),
    fullName: z.string().min(2, "Name is required"),
    country: z.string().min(1, "Select a country"),
    companyName: z.string().optional(),
    gstin: z.string().optional(),
    pincode: z.string().optional(),
  }),
  defaultValues: {
    accountType: "",
    fullName: "",
    country: "",
    companyName: "",
    gstin: "",
    pincode: "",
  },
  config: [
    {
      type: "select",
      name: "accountType",
      label: "Account type",
      colSpan: { default: 12, md: 6 },
      props: {
        options: accountTypes,
        placeholder: "Select type",
        required: true,
      },
    },
    {
      type: "input",
      name: "fullName",
      label: "Full name",
      colSpan: { default: 12, md: 6 },
      props: { required: true },
    },
    {
      type: "select",
      name: "country",
      label: "Country",
      colSpan: { default: 12, md: 6 },
      props: {
        options: countries,
        placeholder: "Select country",
        required: true,
      },
    },
    {
      type: "input",
      name: "companyName",
      label: "Company name",
      colSpan: { default: 12, md: 6 },
      showWhen: (values) => values.accountType === "business",
      props: { required: true },
    },
    {
      type: "input",
      name: "gstin",
      label: "GSTIN",
      colSpan: { default: 12, md: 6 },
      showWhen: (values) =>
        values.accountType === "business" && values.country === "IN",
      props: { maxLength: 15 },
    },
    {
      type: "input",
      name: "pincode",
      label: "PIN code",
      colSpan: { default: 12, md: 6 },
      showWhen: (values) => values.country === "IN",
      props: { format: "digits", maxLength: 6 },
    },
  ],
}

/** Media picker fields — same grid behavior as input/select */
export const mediaExample: BuilderExample = {
  id: "media",
  title: "Media picker",
  description:
    "Cover image and avatar via type: \"media\". Requires ApnaMediaProvider (mock adapter in this playground).",
  columns: { default: 1, md: 2 },
  schema: z.object({
    title: z.string().min(1, "Title is required"),
    coverImage: z.string().optional(),
    avatar: z.string().optional(),
  }),
  defaultValues: {
    title: "",
    coverImage: "",
    avatar: "",
  },
  config: [
    {
      type: "input",
      name: "title",
      label: "Title",
      colSpan: { default: 12 },
      props: { required: true },
    },
    {
      type: "media",
      name: "coverImage",
      label: "Cover image",
      props: { folder: "blog/covers" },
    },
    {
      type: "media",
      name: "avatar",
      label: "Avatar",
      props: { folder: "misc" },
    },
  ],
}

/** File upload fields — form-level upload handler, no media library */
export const uploadExample: BuilderExample = {
  id: "upload",
  title: "File upload",
  description:
    'type: "upload" with form-level upload handler — browse, drag-and-drop, progress, no ApnaMediaProvider needed.',
  columns: { default: 1, md: 2 },
  upload: mockUpload,
  defaultUploadProps: {
    accept: "image/*,.pdf",
    maxSize: 5 * 1024 * 1024,
    resultMode: "url",
  },
  transformUploadResult: (result) =>
    (result as { file?: { path?: string } }).file?.path ?? "",
  schema: z.object({
    title: z.string().min(1, "Title is required"),
    resume: z.string().optional(),
    attachments: z.array(z.string()).optional(),
  }),
  defaultValues: {
    title: "",
    resume: "",
    attachments: [],
  },
  config: [
    {
      type: "input",
      name: "title",
      label: "Title",
      colSpan: { default: 12 },
      props: { required: true },
    },
    {
      type: "upload",
      name: "resume",
      label: "Resume",
      props: { accept: ".pdf", maxFiles: 1 },
    },
    {
      type: "upload",
      name: "attachments",
      label: "Attachments",
      props: { multiple: true, maxFiles: 3, accept: "image/*" },
    },
  ],
}

export const builderExamples: BuilderExample[] = [
  contentEntryExample,
  profileExample,
  eventBookingExample,
  allFieldTypesExample,
  uploadExample,
  mediaExample,
  responsiveGridExample,
  conditionalExample,
]
