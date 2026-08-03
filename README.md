# @alsocoder/apna-form

React form layer built on React Hook Form with optional Zod validation and connected Apna field components.

## Features

- `ApnaForm` with Zod schema validation
- Connected fields: Input, Textarea, OTP, Select, DatePicker, DateRange, DateTime, Editor
- Field arrays (`ApnaFormFieldArray`)
- Conditional fields (`ApnaFormWatch`, `showWhen`)
- Multi-step forms (`ApnaFormSteps`)
- Auto-save drafts (`enableAutoSave` + `onAutoSave`)
- Dirty state (`ApnaFormStatus`, `useApnaForm`)
- Async validation (Zod `.refine()`)
- JSON form builder (`ApnaFormBuilder`)
- Native HTML `<form>` submit support
- React Hook Form compatible (`useApnaForm`, `ApnaFormField`)

## Install

```bash
npm install @alsocoder/apna-form react-hook-form zod @hookform/resolvers
```

Peer dependencies: `react`, `react-dom`, `react-hook-form`.

## Setup

```tsx
import "@alsocoder/apna-form/styles.css"
```

This bundles Apna Input, Select, DatePicker, Editor, and form layout styles.

**Important:** Import this **after** your global CSS. Avoid generic rules like `button[type="button"] { padding; background; }` — they override Select/Editor/DatePicker icon buttons (higher specificity than single-class component rules). The bundle includes a button guard layer for common Apna UI buttons.

## Basic usage

```tsx
import { z } from "zod"
import {
  ApnaForm,
  ApnaFormInput,
  ApnaFormSelect,
  ApnaFormDatePicker,
} from "@alsocoder/apna-form"
import "@alsocoder/apna-form/styles.css"

const schema = z.object({
  name: z.string().min(2),
  country: z.string(),
  dob: z.string(),
})

export function ProfileForm() {
  return (
    <ApnaForm
      schema={schema}
      defaultValues={{ name: "", country: "", dob: "" }}
      onSubmit={(values) => console.log(values)}
    >
      <ApnaFormInput name="name" label="Name" required />
      <ApnaFormSelect name="country" options={countries} label="Country" />
      <ApnaFormDatePicker name="dob" label="Date of birth" />
      <button type="submit">Save</button>
    </ApnaForm>
  )
}
```

## Conditional fields

```tsx
<ApnaFormWatch names={["country"]}>
  {(country) =>
    country === "IN" ? (
      <ApnaFormInput name="pincode" label="PIN code" format="digits" />
    ) : null
  }
</ApnaFormWatch>
```

Or declarative:

```tsx
<ApnaFormInput name="gstin" showWhen={(values) => values.country === "IN"} />
```

## Multi-step

```tsx
<ApnaForm schema={schema} onSubmit={save}>
  <ApnaFormSteps>
    <ApnaFormStep id="personal" title="Personal" fields={["name", "email"]}>
      <ApnaFormInput name="name" label="Name" />
      <ApnaFormInput name="email" label="Email" format="email" />
    </ApnaFormStep>
    <ApnaFormStep id="address" title="Address" fields={["country"]}>
      <ApnaFormSelect name="country" options={countries} label="Country" />
    </ApnaFormStep>
    <ApnaFormStepActions />
  </ApnaFormSteps>
</ApnaForm>
```

## Field arrays

```tsx
<ApnaFormFieldArray name="phones">
  {(fields, { append, remove }) => (
    <>
      {fields.map((field, index) => (
        <ApnaFormInput
          key={field.id}
          name={`phones.${index}.number`}
          label={`Phone ${index + 1}`}
        />
      ))}
      <button type="button" onClick={() => append({ number: "" })}>
        Add phone
      </button>
    </>
  )}
</ApnaFormFieldArray>
```

## Auto-save

```tsx
<ApnaForm
  schema={schema}
  enableAutoSave
  autoSaveDebounceMs={800}
  onAutoSave={(values) => saveDraft(values)}
  onSubmit={publish}
>
  ...
</ApnaForm>
```

## Form builder

`ApnaFormBuilder` renders fields from a JSON config on a **12-column responsive grid**.

| Prop | Purpose |
|------|---------|
| `columns` | Default fields per row per breakpoint (`span = 12 / columns`) |
| `field.colSpan` | Per-field override (1–12 columns) |
| `type: "editor"` | Always full width (12 columns) on every breakpoint |
| `type: "media"` | Lazy-loaded media picker (optional `@alsocoder/apna-media-library` peer) |

Breakpoints: `default` (mobile), `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px.

```tsx
const config = [
  { type: "input", name: "title", label: "Title", colSpan: { md: 8 } },
  { type: "select", name: "role", label: "Role", colSpan: { md: 4 }, props: { options: roles } },
  { type: "date", name: "startDate", label: "Start date" },
  { type: "editor", name: "description", label: "Description" },
] as const

<ApnaFormBuilder
  columns={{ default: 1, md: 2, lg: 3 }}
  config={config}
  schema={schema}
  onSubmit={save}
/>
```

Editor and media field types are **lazy-loaded** in the builder — their JS chunks load only when used in `config`.

### Media picker (optional)

Install `@alsocoder/apna-media-library`, wrap your app with `ApnaMediaProvider`, then use `{ type: "media", name: "cover", label: "Cover" }`.

For editor image insertion via media library, pass `imageUpload.pick` in field `props`.

## Advanced: custom field

```tsx
<ApnaFormField
  name="email"
  render={({ field, fieldState }) => (
    <ApnaInput
      value={field.value}
      onValueChange={field.onChange}
      onBlur={field.onBlur}
      error={fieldState.error?.message}
    />
  )}
/>
```

## Yup (optional)

```tsx
import { createYupResolver } from "@alsocoder/apna-form"

const resolver = await createYupResolver(yupSchema)
<ApnaForm resolver={resolver} onSubmit={save}>...</ApnaForm>
```

## Development

```bash
npm install
npm run build:local
cd playground && npm install && npm run dev
```

Playground runs at `http://localhost:5179`.

## License

MIT
