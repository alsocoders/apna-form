import { ApnaInput, type ApnaInputProps } from "@alsocoder/apna-input"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapValueChangeFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormInputProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<ApnaInputProps, "name" | "value" | "onValueChange" | "onBlur" | "error" | "errorText"> & {
      name: FieldPath<T>
    }

export function ApnaFormInput<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  ...props
}: ApnaFormInputProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaInput
          {...(fieldProps as ApnaInputProps)}
          {...mapValueChangeFieldProps(field, fieldState)}
        />
      )}
      {...props}
    />
  )
}
