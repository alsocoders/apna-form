import {
  ApnaDateTimePicker,
  type ApnaDateTimePickerProps,
} from "@alsocoder/apna-date-picker"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapValueChangeFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormDateTimePickerProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaDateTimePickerProps,
      "name" | "value" | "onValueChange" | "onBlur" | "error" | "errorText"
    > & {
      name: FieldPath<T>
    }

export function ApnaFormDateTimePicker<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  ...props
}: ApnaFormDateTimePickerProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaDateTimePicker
          {...(fieldProps as ApnaDateTimePickerProps)}
          {...mapValueChangeFieldProps(field, fieldState)}
        />
      )}
      {...props}
    />
  )
}
