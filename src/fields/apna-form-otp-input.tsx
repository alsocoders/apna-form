import { ApnaOtpInput, type ApnaOtpInputProps } from "@alsocoder/apna-input"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapOtpFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormOtpInputProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaOtpInputProps,
      "name" | "value" | "onValueChange" | "onBlur" | "error" | "errorText" | "invalid" | "invalidMessage"
    > & {
      name: FieldPath<T>
    }

export function ApnaFormOtpInput<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  render: otpRender,
  ...props
}: ApnaFormOtpInputProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaOtpInput
          {...(fieldProps as ApnaOtpInputProps)}
          {...mapOtpFieldProps(field, fieldState)}
          render={otpRender}
        />
      )}
      {...props}
    />
  )
}
