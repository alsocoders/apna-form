import {
  ApnaDatePicker,
  type ApnaDatePickerProps,
} from "@alsocoder/apna-date-picker"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapValueChangeFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormDatePickerProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaDatePickerProps,
      "name" | "value" | "onValueChange" | "onBlur" | "error" | "errorText"
    > & {
      name: FieldPath<T>
    }

export function ApnaFormDatePicker<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  ...props
}: ApnaFormDatePickerProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaDatePicker
          {...(fieldProps as ApnaDatePickerProps)}
          {...mapValueChangeFieldProps(field, fieldState)}
        />
      )}
      {...props}
    />
  )
}
