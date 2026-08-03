import type { FieldValues } from "react-hook-form"

import { ApnaFormDatePicker } from "../fields/apna-form-date-picker"
import { ApnaFormDateRangePicker } from "../fields/apna-form-date-range-picker"
import { ApnaFormDateTimePicker } from "../fields/apna-form-date-time-picker"
import { ApnaFormInput } from "../fields/apna-form-input"
import { ApnaFormOtpInput } from "../fields/apna-form-otp-input"
import { ApnaFormSelect } from "../fields/apna-form-select"
import { ApnaFormTextarea } from "../fields/apna-form-textarea"
import type { ApnaFormFieldConfig } from "./apna-form-builder.types"

export function renderBuilderField<T extends FieldValues>(
  field: ApnaFormFieldConfig<T>
) {
  const common = {
    name: field.name,
    label: field.label,
    showWhen: field.showWhen,
    ...(field.props ?? {}),
  }

  switch (field.type) {
    case "input":
      return <ApnaFormInput {...common} />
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
