import type { FieldValues } from "react-hook-form"

import { ApnaFormMediaPicker } from "../fields/apna-form-media-picker"
import type { ApnaFormFieldConfig } from "./apna-form-builder.types"

export default function ApnaFormBuilderMediaField<T extends FieldValues>({
  field,
}: {
  field: ApnaFormFieldConfig<T>
}) {
  const common = {
    name: field.name,
    label: field.label,
    showWhen: field.showWhen,
    ...(field.props ?? {}),
  }

  return <ApnaFormMediaPicker {...common} />
}
