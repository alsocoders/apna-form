import type { CSSProperties } from "react"

import {
  APNA_FORM_BREAKPOINTS,
  type ApnaFormBreakpoint,
  type ApnaFormColumns,
  type ApnaFormFieldConfig,
  type ApnaFormResponsiveValue,
} from "./apna-form-builder.types"

export {
  APNA_FORM_BREAKPOINTS,
  type ApnaFormBreakpoint,
  type ApnaFormColSpan,
  type ApnaFormColumns,
  type ApnaFormResponsiveValue,
} from "./apna-form-builder.types"

const FULL_WIDTH_SPAN = 12

const CSS_VAR_BY_BREAKPOINT: Record<ApnaFormBreakpoint, string> = {
  default: "--apna-form-span",
  sm: "--apna-form-span-sm",
  md: "--apna-form-span-md",
  lg: "--apna-form-span-lg",
  xl: "--apna-form-span-xl",
}

function clampSpan(value: number) {
  return Math.min(12, Math.max(1, Math.round(value)))
}

function normalizeResponsiveValue<T>(
  value: ApnaFormResponsiveValue<T> | undefined
): Partial<Record<ApnaFormBreakpoint, T>> {
  if (value === undefined) {
    return {}
  }

  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value
  }

  return { default: value as T }
}

function columnsToSpan(columns: number) {
  return clampSpan(12 / columns)
}

function resolveSpanAtBreakpoint(
  breakpoint: ApnaFormBreakpoint,
  field: ApnaFormFieldConfig,
  columns?: ApnaFormColumns
) {
  if (field.type === "editor") {
    return FULL_WIDTH_SPAN
  }

  const fieldSpans = normalizeResponsiveValue(field.colSpan)
  if (fieldSpans[breakpoint] !== undefined) {
    return clampSpan(fieldSpans[breakpoint]!)
  }

  const columnValues = normalizeResponsiveValue(columns)
  if (columnValues[breakpoint] !== undefined) {
    return columnsToSpan(columnValues[breakpoint]!)
  }

  for (let index = APNA_FORM_BREAKPOINTS.indexOf(breakpoint); index >= 0; index -= 1) {
    const key = APNA_FORM_BREAKPOINTS[index]

    if (fieldSpans[key] !== undefined) {
      return clampSpan(fieldSpans[key]!)
    }

    if (columnValues[key] !== undefined) {
      return columnsToSpan(columnValues[key]!)
    }
  }

  return FULL_WIDTH_SPAN
}

export function resolveFieldColSpan(
  field: ApnaFormFieldConfig,
  columns?: ApnaFormColumns
) {
  return APNA_FORM_BREAKPOINTS.reduce(
    (resolved, breakpoint) => {
      resolved[breakpoint] = resolveSpanAtBreakpoint(breakpoint, field, columns)
      return resolved
    },
    {} as Record<ApnaFormBreakpoint, number>
  )
}

export function colSpanStyleVars(
  field: ApnaFormFieldConfig,
  columns?: ApnaFormColumns
): CSSProperties {
  const resolved = resolveFieldColSpan(field, columns)
  const style: Record<string, number> = {}

  for (const breakpoint of APNA_FORM_BREAKPOINTS) {
    style[CSS_VAR_BY_BREAKPOINT[breakpoint]] = resolved[breakpoint]
  }

  return style as CSSProperties
}
