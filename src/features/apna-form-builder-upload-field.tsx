import type { FieldValues } from "react-hook-form"

import { ApnaFormUpload } from "../fields/apna-form-upload"
import type { ApnaFormFieldConfig } from "./apna-form-builder.types"

export default function ApnaFormBuilderUploadField<T extends FieldValues>({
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

  return <ApnaFormUpload {...common} />
}
