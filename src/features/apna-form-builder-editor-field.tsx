import type { FieldValues } from "react-hook-form"

import { ApnaFormEditor } from "../fields/apna-form-editor"
import type { ApnaFormFieldConfig } from "./apna-form-builder.types"

export default function ApnaFormBuilderEditorField<T extends FieldValues>({
  field,
}: {
  field: ApnaFormFieldConfig<T>
}) {
  const common = {
    name: field.name,
    label: field.label,
    showWhen: field.showWhen,
    minHeight: "240px",
    maxHeight: "360px",
    ...(field.props ?? {}),
  }

  return <ApnaFormEditor {...common} />
}
