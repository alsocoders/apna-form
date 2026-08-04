import type { FieldPath, FieldValues } from "react-hook-form"

export type ApnaFormBreakpoint = "default" | "sm" | "md" | "lg" | "xl"

export type ApnaFormResponsiveValue<T> =
  | T
  | Partial<Record<ApnaFormBreakpoint, T>>

export type ApnaFormColSpan = ApnaFormResponsiveValue<number>

export type ApnaFormColumns = ApnaFormResponsiveValue<number>

export const APNA_FORM_BREAKPOINTS = [
  "default",
  "sm",
  "md",
  "lg",
  "xl",
] as const satisfies readonly ApnaFormBreakpoint[]

export type ApnaFormFieldType =
  | "input"
  | "textarea"
  | "select"
  | "date"
  | "dateRange"
  | "datetime"
  | "editor"
  | "upload"
  | "otp"
  | "media"

export type ApnaFormFieldConfig<T extends FieldValues = FieldValues> = {
  type: ApnaFormFieldType
  name: FieldPath<T>
  label?: string
  description?: string
  showWhen?: (values: T) => boolean
  colSpan?: ApnaFormColSpan
  props?: Record<string, unknown>
}
