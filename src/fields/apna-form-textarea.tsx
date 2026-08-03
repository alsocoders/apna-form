import { ApnaTextarea, type ApnaTextareaProps } from "@alsocoder/apna-input"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapValueChangeFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormTextareaProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaTextareaProps,
      "name" | "value" | "onValueChange" | "onBlur" | "error" | "errorText"
    > & {
      name: FieldPath<T>
    }

export function ApnaFormTextarea<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  ...props
}: ApnaFormTextareaProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaTextarea
          {...(fieldProps as ApnaTextareaProps)}
          {...mapValueChangeFieldProps(field, fieldState)}
        />
      )}
      {...props}
    />
  )
}
