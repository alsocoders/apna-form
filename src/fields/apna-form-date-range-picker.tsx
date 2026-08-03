import {
  ApnaDateRangePicker,
  type ApnaDateRangePickerProps,
} from "@alsocoder/apna-date-picker"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapValueChangeFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormDateRangePickerProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaDateRangePickerProps,
      "name" | "value" | "onValueChange" | "onBlur" | "error" | "errorText"
    > & {
      name: FieldPath<T>
    }

export function ApnaFormDateRangePicker<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  ...props
}: ApnaFormDateRangePickerProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaDateRangePicker
          {...(fieldProps as ApnaDateRangePickerProps)}
          {...mapValueChangeFieldProps(field, fieldState)}
        />
      )}
      {...props}
    />
  )
}
