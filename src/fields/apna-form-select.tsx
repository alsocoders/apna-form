import { ApnaSelect, type ApnaSelectProps } from "@alsocoder/apna-select"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapSelectFieldProps } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormSelectProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaSelectProps,
      "name" | "value" | "onValueChange" | "onBlur" | "fieldError" | "fieldErrorText"
    > & {
      name: FieldPath<T>
    }

export function ApnaFormSelect<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  ...props
}: ApnaFormSelectProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => (
        <ApnaSelect
          {...({
            ...(fieldProps as ApnaSelectProps),
            ...mapSelectFieldProps(field, fieldState),
          } as ApnaSelectProps)}
        />
      )}
      {...props}
    />
  )
}
