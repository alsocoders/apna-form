import { ApnaEditor, type ApnaEditorProps } from "@alsocoder/apna-editor"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapEditorFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormEditorProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaEditorProps,
      "name" | "value" | "onChange" | "onBlur" | "error" | "errorText"
    > & {
      name: FieldPath<T>
    }

export function ApnaFormEditor<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  minHeight = "240px",
  maxHeight = "360px",
  ...props
}: ApnaFormEditorProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      minHeight={minHeight}
      maxHeight={maxHeight}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaEditor
          {...(fieldProps as ApnaEditorProps)}
          {...mapEditorFieldProps(field, fieldState)}
        />
      )}
      {...props}
    />
  )
}
