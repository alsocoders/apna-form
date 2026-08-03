import * as React from "react"
import {
  useFieldArray,
  useFormContext,
  type FieldArrayPath,
  type FieldValues,
} from "react-hook-form"

import { defaultClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"

export function ApnaFormFieldArray<
  T extends FieldValues,
  TName extends FieldArrayPath<T> = FieldArrayPath<T>,
>({
  name,
  className,
  children,
}: {
  name: TName
  className?: string
  children: (
    fields: ReturnType<typeof useFieldArray<T, TName>>["fields"],
    actions: Pick<
      ReturnType<typeof useFieldArray<T, TName>>,
      "append" | "remove" | "insert" | "move" | "swap" | "update"
    >
  ) => React.ReactNode
}) {
  const { control } = useFormContext<T>()
  const { fields, append, remove, insert, move, swap, update } = useFieldArray({
    control,
    name,
  })

  return (
    <div className={cn(defaultClassNames.fieldArray, className)}>
      {children(fields, { append, remove, insert, move, swap, update })}
    </div>
  )
}

export function ApnaFormFieldArrayItem({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("apna-form-field-array-item", className)}>{children}</div>
  )
}
