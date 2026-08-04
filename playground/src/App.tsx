import { useState } from "react"
import { z } from "zod"
import {
  ApnaForm,
  ApnaFormBuilder,
  ApnaFormDatePicker,
  ApnaFormEditor,
  ApnaFormFieldArray,
  ApnaFormFieldArrayItem,
  ApnaFormInput,
  ApnaFormSelect,
  ApnaFormStatus,
  ApnaFormStep,
  ApnaFormStepActions,
  ApnaFormSteps,
  ApnaFormTextarea,
  ApnaFormWatch,
} from "@alsocoder/apna-form"
import "@alsocoder/apna-form/styles.css"
import { builderExamples, type BuilderExample } from "./builder-configs"

const countries = [
  { value: "IN", label: "India" },
  { value: "US", label: "United States" },
  { value: "UK", label: "United Kingdom" },
]

const registrationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  country: z.string().min(1, "Select a country"),
  dob: z.string().min(1, "Select date of birth"),
  bio: z.string().optional(),
})

type RegistrationValues = z.infer<typeof registrationSchema>

const multiStepSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  country: z.string().min(1, "Select a country"),
  pincode: z.string().optional(),
})

const phonesSchema = z.object({
  phones: z
    .array(z.object({ number: z.string().min(10, "Enter 10 digits") }))
    .min(1),
})

function ResultPanel({ children }: { children: string }) {
  return (
    <pre className="apna-playground-result apna-playground-result--success">
      {children}
    </pre>
  )
}

function ErrorPanel({ children }: { children: string }) {
  return <p className="apna-playground-error">{children}</p>
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="apna-playground-section">
      <div>
        <h2 className="apna-playground-section__title">{title}</h2>
        {description ? (
          <p className="apna-playground-section__desc">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  )
}

function RegistrationDemo() {
  const [result, setResult] = useState<string>("")

  return (
    <Section
      title="Registration"
      description="Schema validation with connected Input, Select, DatePicker, and Editor fields."
    >
      <ApnaForm<RegistrationValues>
        schema={registrationSchema}
        defaultValues={{ name: "", email: "", country: "", dob: "", bio: "" }}
        resetOnSubmit
        onSubmit={(values) => setResult(JSON.stringify(values, null, 2))}
      >
        <ApnaFormStatus showSaved />
        <ApnaFormInput name="name" label="Name" required />
        <ApnaFormInput name="email" label="Email" format="email" required />
        <ApnaFormSelect
          name="country"
          label="Country"
          options={countries}
          placeholder="Select country"
          required
        />
        <ApnaFormDatePicker name="dob" label="Date of birth" required />
        <ApnaFormEditor name="bio" label="About" />
        <div className="apna-playground-form-actions">
          <button
            type="submit"
            className="apna-playground-btn apna-playground-btn--primary"
          >
            Save profile
          </button>
        </div>
      </ApnaForm>
      {result ? (
        <pre className="apna-playground-result">{result}</pre>
      ) : null}
    </Section>
  )
}

function ConditionalDemo() {
  const [result, setResult] = useState("")

  return (
    <Section
      title="Conditional field"
      description="Show PIN code only when country is India (ApnaFormWatch)."
    >
      <ApnaForm
        schema={multiStepSchema}
        defaultValues={{ name: "", email: "", country: "", pincode: "" }}
        onSubmit={(values) => setResult(JSON.stringify(values, null, 2))}
      >
        <ApnaFormSelect
          name="country"
          label="Country"
          options={countries}
          placeholder="Select country"
        />
        <ApnaFormWatch names="country">
          {(country) =>
            country === "IN" ? (
              <ApnaFormInput
                name="pincode"
                label="PIN code"
                format="digits"
                maxLength={6}
              />
            ) : null
          }
        </ApnaFormWatch>
        <div className="apna-playground-form-actions">
          <button
            type="submit"
            className="apna-playground-btn apna-playground-btn--primary"
          >
            Submit
          </button>
        </div>
      </ApnaForm>
      {result ? <ResultPanel>{result}</ResultPanel> : null}
    </Section>
  )
}

function MultiStepDemo() {
  const [submitted, setSubmitted] = useState("")

  return (
    <Section
      title="Multi-step form"
      description="Step validation, progress indicator, and styled navigation actions."
    >
      <ApnaForm
        schema={multiStepSchema}
        defaultValues={{ name: "", email: "", country: "", pincode: "" }}
        onSubmit={(values) =>
          setSubmitted(JSON.stringify(values, null, 2))
        }
      >
        <ApnaFormSteps>
          <ApnaFormStep
            id="personal"
            title="Personal"
            fields={["name", "email"]}
          >
            <ApnaFormInput name="name" label="Name" required />
            <ApnaFormInput
              name="email"
              label="Email"
              format="email"
              required
            />
          </ApnaFormStep>
          <ApnaFormStep
            id="address"
            title="Address"
            fields={["country", "pincode"]}
          >
            <ApnaFormSelect
              name="country"
              label="Country"
              options={countries}
              placeholder="Select country"
              required
            />
            <ApnaFormWatch names="country">
              {(country) =>
                country === "IN" ? (
                  <ApnaFormInput
                    name="pincode"
                    label="PIN code"
                    format="digits"
                    maxLength={6}
                  />
                ) : null
              }
            </ApnaFormWatch>
          </ApnaFormStep>
          <ApnaFormStepActions />
        </ApnaFormSteps>
      </ApnaForm>
      {submitted ? (
        <pre className="apna-playground-result">{submitted}</pre>
      ) : null}
    </Section>
  )
}

function FieldArrayDemo() {
  const [result, setResult] = useState("")

  return (
    <Section
      title="Field array"
      description="Dynamic list of phone numbers with add and remove actions."
    >
      <ApnaForm
        schema={phonesSchema}
        defaultValues={{ phones: [{ number: "" }] }}
        onSubmit={(values) => setResult(JSON.stringify(values, null, 2))}
      >
        <ApnaFormFieldArray name="phones">
          {(fields, { append, remove }) => (
            <>
              {fields.map((field, index) => (
                <ApnaFormFieldArrayItem
                  key={field.id}
                  className="apna-form-field-array-item--row"
                >
                  <ApnaFormInput
                    name={`phones.${index}.number`}
                    label={`Phone ${index + 1}`}
                    format="phone-india"
                  />
                  {fields.length > 1 ? (
                    <button
                      type="button"
                      className="apna-form-field-array-remove"
                      onClick={() => remove(index)}
                    >
                      Remove
                    </button>
                  ) : null}
                </ApnaFormFieldArrayItem>
              ))}
              <button
                type="button"
                className="apna-form-field-array-add"
                onClick={() => append({ number: "" })}
              >
                + Add phone
              </button>
            </>
          )}
        </ApnaFormFieldArray>
        <div className="apna-playground-form-actions">
          <button
            type="submit"
            className="apna-playground-btn apna-playground-btn--primary"
          >
            Save phones
          </button>
        </div>
      </ApnaForm>
      {result ? <ResultPanel>{result}</ResultPanel> : null}
    </Section>
  )
}

function AutoSaveDemo() {
  const [draft, setDraft] = useState("")
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null)
  const [published, setPublished] = useState("")

  return (
    <Section
      title="Auto-save draft"
      description="In-memory demo only — refresh clears the draft. onAutoSave fires 600ms after typing stops."
    >
      <ApnaForm
        schema={z.object({
          title: z.string().min(1),
          body: z.string().optional(),
        })}
        defaultValues={{ title: "", body: "" }}
        enableAutoSave
        autoSaveDebounceMs={600}
        resetOnSubmit
        onAutoSave={(values) => {
          setDraft(JSON.stringify(values, null, 2))
          setLastSavedAt(new Date().toLocaleTimeString())
        }}
        onSubmit={(values) =>
          setPublished(JSON.stringify(values, null, 2))
        }
      >
        <ApnaFormStatus showSaved dirtyLabel="Draft not published" savedLabel="Published" />
        <ApnaFormInput name="title" label="Title" required />
        <ApnaFormTextarea name="body" label="Body" rows={4} />
        <div className="apna-playground-form-actions">
          <button
            type="submit"
            className="apna-playground-btn apna-playground-btn--primary"
          >
            Publish
          </button>
        </div>
      </ApnaForm>
      {lastSavedAt ? (
        <p className="apna-playground-autosave-meta">
          Last auto-saved at {lastSavedAt}
        </p>
      ) : null}
      {draft ? <pre className="apna-playground-result">{draft}</pre> : null}
      {published ? (
        <>
          <p className="apna-playground-autosave-meta">Published successfully</p>
          <ResultPanel>{published}</ResultPanel>
        </>
      ) : null}
    </Section>
  )
}

function BuilderExampleDemo({ example }: { example: BuilderExample }) {
  const [result, setResult] = useState("")
  const [errorSummary, setErrorSummary] = useState("")

  return (
    <Section
      title={`Form builder · ${example.title}`}
      description={example.description}
    >
      <p className="apna-playground-builder-meta">
        Config: <code>{example.id}</code> · columns{" "}
        <code>{JSON.stringify(example.columns)}</code> ·{" "}
        {example.config.length} fields
      </p>
      <ApnaFormBuilder
        columns={example.columns}
        config={example.config}
        schema={example.schema}
        defaultValues={example.defaultValues}
        upload={example.upload}
        transformUploadResult={example.transformUploadResult}
        defaultUploadProps={example.defaultUploadProps}
        onSubmit={(values) => {
          setErrorSummary("")
          setResult(JSON.stringify(values, null, 2))
        }}
        onError={() => {
          setResult("")
          setErrorSummary("Fill all required fields")
        }}
      >
        <div className="apna-playground-form-actions">
          <button
            type="submit"
            className="apna-playground-btn apna-playground-btn--primary"
          >
            Submit
          </button>
        </div>
      </ApnaFormBuilder>
      {errorSummary ? <ErrorPanel>{errorSummary}</ErrorPanel> : null}
      {result ? <ResultPanel>{result}</ResultPanel> : null}
    </Section>
  )
}

function BuilderDemos() {
  return (
    <>
      {builderExamples.map((example) => (
        <BuilderExampleDemo key={example.id} example={example} />
      ))}
    </>
  )
}

function AsyncValidationDemo() {
  const [result, setResult] = useState("")
  const [errorSummary, setErrorSummary] = useState("")

  const schema = z.object({
    username: z
      .string()
      .min(2)
      .refine(
        async (value) => {
          await new Promise((resolve) => window.setTimeout(resolve, 500))
          return value !== "taken"
        },
        { message: "Username is already taken" }
      ),
  })

  return (
    <Section
      title="Async validation"
      description='Blur the field to run async check, or click Check username to validate all. Try "taken" (500ms delay).'
    >
      <ApnaForm
        schema={schema}
        mode="onBlur"
        defaultValues={{ username: "" }}
        onSubmit={(values) => {
          setErrorSummary("")
          setResult(JSON.stringify(values, null, 2))
        }}
        onError={() => {
          setResult("")
          setErrorSummary("Fix validation errors before continuing")
        }}
      >
        <ApnaFormStatus showValidating validatingLabel="Checking username…" />
        <ApnaFormInput name="username" label="Username" required />
        <div className="apna-playground-form-actions">
          <button
            type="submit"
            className="apna-playground-btn apna-playground-btn--primary"
          >
            Check username
          </button>
        </div>
      </ApnaForm>
      {errorSummary ? <ErrorPanel>{errorSummary}</ErrorPanel> : null}
      {result ? <ResultPanel>{result}</ResultPanel> : null}
    </Section>
  )
}

export default function App() {
  return (
    <div className="apna-playground">
      <header className="apna-playground-header">
        <div className="apna-playground-header__inner">
          <h1>@alsocoder/apna-form</h1>
          <p>React Hook Form + Zod + connected Apna field components</p>
        </div>
      </header>
      <main className="apna-playground-main">
        <RegistrationDemo />
        <ConditionalDemo />
        <MultiStepDemo />
        <FieldArrayDemo />
        <AutoSaveDemo />
        <BuilderDemos />
        <AsyncValidationDemo />
      </main>
    </div>
  )
}
