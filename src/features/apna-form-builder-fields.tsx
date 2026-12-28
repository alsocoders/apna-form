import type { FieldValues } from "react-hook-form"

import { ApnaFormDatePicker } from "../fields/apna-form-date-picker"
import { ApnaFormDateRangePicker } from "../fields/apna-form-date-range-picker"
import { ApnaFormDateTimePicker } from "../fields/apna-form-date-time-picker"
import { ApnaFormInput } from "../fields/apna-form-input"
import { ApnaFormUnitInput, type ApnaFormUnitOption } from "../fields/apna-form-unit-input"
import { ApnaFormOtpInput } from "../fields/apna-form-otp-input"
import { ApnaFormSelect } from "../fields/apna-form-select"
import { ApnaFormTextarea } from "../fields/apna-form-textarea"
import type { ApnaFormFieldConfig } from "./apna-form-builder.types"

export function renderBuilderField<T extends FieldValues>(
  field: ApnaFormFieldConfig<T>,
  values?: T
) {
  const anyField = field as Record<string, unknown>
  const extraProps = (typeof field.props === "function" && values
    ? field.props(values)
    : (field.props ?? {})) as Record<string, unknown>

  const options = (typeof field.options === "function" && values
    ? field.options(values)
    : (extraProps.options ?? anyField.options)) as unknown[] | undefined

  const placeholder = (typeof field.placeholder === "function" && values
    ? field.placeholder(values)
    : (extraProps.placeholder ?? anyField.placeholder)) as string | undefined

  const common = {
    name: field.name,
    label: field.label,
    description: field.description,
    showWhen: field.showWhen,
    ...(options !== undefined ? { options } : {}),
    ...(anyField.defaultValue !== undefined ? { defaultValue: anyField.defaultValue } : {}),
    ...(placeholder !== undefined ? { placeholder } : {}),
    ...extraProps,
  }

  switch (field.type) {
    case "input":
      return <ApnaFormInput {...common} />
    case "unit":
      return (
        <ApnaFormUnitInput
          {...(common as typeof common & {
            units: ApnaFormUnitOption[]
            mode?: "number" | "text"
            defaultUnit?: string
          })}
        />
      )
    case "textarea":
      return <ApnaFormTextarea {...common} />
    case "select":
      return <ApnaFormSelect {...common} />
    case "date":
      return <ApnaFormDatePicker {...common} />
    case "dateRange":
      return <ApnaFormDateRangePicker {...common} />
    case "datetime":
      return <ApnaFormDateTimePicker {...common} />
    case "otp":
      return <ApnaFormOtpInput {...common} />
    default:
      return null
  }
}
