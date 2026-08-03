import * as React from "react"
import { Controller, useFormContext, type ControllerFieldState } from "react-hook-form"
import type { FieldPath, FieldValues } from "react-hook-form"

import type { ApnaFormConnectedFieldProps } from "../core/types"

export function useShowWhenField<T extends FieldValues>(
  showWhen: ((values: T) => boolean) | undefined
) {
  const { watch } = useFormContext<T>()
  const values = watch()

  if (!showWhen) {
    return true
  }

  return showWhen(values)
}

export function ApnaFormConnectedField<
  T extends FieldValues,
  TName extends FieldPath<T>,
>({
  name,
  showWhen,
  render,
  ...props
}: ApnaFormConnectedFieldProps<T> & {
  name: TName
  render: (
    fieldProps: Record<string, unknown>,
    controller: {
      field: {
        name: TName
        value: unknown
        onChange: (value: unknown) => void
        onBlur: () => void
        ref: React.Ref<unknown>
      }
      fieldState: ControllerFieldState
    }
  ) => React.ReactNode
  [key: string]: unknown
}) {
  const { control } = useFormContext<T>()
  const visible = useShowWhenField<T>(showWhen)

  if (!visible) {
    return null
  }

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <>{render(props, { field, fieldState })}</>
      )}
    />
  )
}
