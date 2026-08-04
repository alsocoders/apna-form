import type { CSSProperties } from "react"

import {
  APNA_FORM_BREAKPOINTS,
  type ApnaFormBreakpoint,
  type ApnaFormColumns,
  type ApnaFormFieldConfig,
  type ApnaFormFieldType,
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

type LayoutGroup = "full" | "tall" | "compact"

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

function getLayoutGroup(type: ApnaFormFieldType): LayoutGroup {
  switch (type) {
    case "editor":
      return "full"
    case "textarea":
    case "upload":
      return "tall"
    default:
      return "compact"
  }
}

function getFieldColSpanAtBreakpoint(
  breakpoint: ApnaFormBreakpoint,
  field: ApnaFormFieldConfig
) {
  const fieldSpans = normalizeResponsiveValue(field.colSpan)

  for (
    let index = APNA_FORM_BREAKPOINTS.indexOf(breakpoint);
    index >= 0;
    index -= 1
  ) {
    const key = APNA_FORM_BREAKPOINTS[index]
    if (fieldSpans[key] !== undefined) {
      return clampSpan(fieldSpans[key]!)
    }
  }

  return undefined
}

function getColumnsPerRowAtBreakpoint(
  breakpoint: ApnaFormBreakpoint,
  columns?: ApnaFormColumns
) {
  const columnValues = normalizeResponsiveValue(columns)

  for (
    let index = APNA_FORM_BREAKPOINTS.indexOf(breakpoint);
    index >= 0;
    index -= 1
  ) {
    const key = APNA_FORM_BREAKPOINTS[index]
    if (columnValues[key] !== undefined) {
      return columnValues[key]!
    }
  }

  return 1
}

function resolveBaseSpanAtBreakpoint(
  breakpoint: ApnaFormBreakpoint,
  field: ApnaFormFieldConfig,
  columns?: ApnaFormColumns
) {
  if (field.type === "editor") {
    return FULL_WIDTH_SPAN
  }

  const fieldSpan = getFieldColSpanAtBreakpoint(breakpoint, field)
  if (fieldSpan !== undefined) {
    return fieldSpan
  }

  return columnsToSpan(getColumnsPerRowAtBreakpoint(breakpoint, columns))
}

function assignAutoSpansForGroup(
  indices: number[],
  config: ApnaFormFieldConfig[],
  breakpoint: ApnaFormBreakpoint,
  maxPerRow: number,
  spans: number[]
) {
  let position = 0

  while (position < indices.length) {
    const chunk: number[] = []

    while (position < indices.length && chunk.length < maxPerRow) {
      const index = indices[position]!
      const explicit = getFieldColSpanAtBreakpoint(breakpoint, config[index]!)

      if (explicit !== undefined) {
        if (chunk.length > 0) {
          break
        }

        spans[index] = explicit
        position += 1
        break
      }

      chunk.push(index)
      position += 1
    }

    if (chunk.length === 0) {
      continue
    }

    const autoSpan = FULL_WIDTH_SPAN / chunk.length
    for (const index of chunk) {
      spans[index] = autoSpan
    }
  }
}

function normalizeBuilderRowSpans(
  config: ApnaFormFieldConfig[],
  breakpoint: ApnaFormBreakpoint,
  spans: number[]
) {
  let usedColumns = 0
  let rowIndices: number[] = []

  const flushRow = () => {
    if (rowIndices.length === 0) {
      return
    }

    const groups = new Set(
      rowIndices.map((index) => getLayoutGroup(config[index]!.type))
    )

    if (groups.size > 1) {
      for (const index of rowIndices) {
        spans[index] = FULL_WIDTH_SPAN
      }
    } else if (rowIndices.length === 1) {
      spans[rowIndices[0]!] = FULL_WIDTH_SPAN
    } else {
      const allAuto = rowIndices.every(
        (index) =>
          getFieldColSpanAtBreakpoint(breakpoint, config[index]!) === undefined
      )

      if (allAuto) {
        const evenSpan = FULL_WIDTH_SPAN / rowIndices.length
        for (const index of rowIndices) {
          spans[index] = evenSpan
        }
      }
    }

    rowIndices = []
    usedColumns = 0
  }

  for (let index = 0; index < config.length; index += 1) {
    const span = spans[index] ?? FULL_WIDTH_SPAN

    if (usedColumns > 0 && usedColumns + span > FULL_WIDTH_SPAN) {
      flushRow()
    }

    rowIndices.push(index)
    usedColumns += span

    if (usedColumns === FULL_WIDTH_SPAN) {
      flushRow()
    }
  }

  flushRow()
}

function resolveSpansAtBreakpoint(
  breakpoint: ApnaFormBreakpoint,
  config: ApnaFormFieldConfig[],
  columns?: ApnaFormColumns
) {
  const spans = config.map((field) =>
    resolveBaseSpanAtBreakpoint(breakpoint, field, columns)
  )
  const maxPerRow = getColumnsPerRowAtBreakpoint(breakpoint, columns)

  let index = 0
  while (index < config.length) {
    const field = config[index]!
    const group = getLayoutGroup(field.type)

    if (group === "full") {
      spans[index] = FULL_WIDTH_SPAN
      index += 1
      continue
    }

    const runStart = index
    let runEnd = index + 1

    while (runEnd < config.length) {
      const nextField = config[runEnd]!
      const nextGroup = getLayoutGroup(nextField.type)
      if (nextGroup === "full" || nextGroup !== group) {
        break
      }
      runEnd += 1
    }

    const runIndices = Array.from(
      { length: runEnd - runStart },
      (_, offset) => runStart + offset
    )

    assignAutoSpansForGroup(
      runIndices,
      config,
      breakpoint,
      maxPerRow,
      spans
    )

    index = runEnd
  }

  normalizeBuilderRowSpans(config, breakpoint, spans)

  return spans
}

export function resolveBuilderGridColSpans(
  config: ApnaFormFieldConfig[],
  columns?: ApnaFormColumns
) {
  const result: Record<string, Record<ApnaFormBreakpoint, number>> = {}

  for (const breakpoint of APNA_FORM_BREAKPOINTS) {
    const spans = resolveSpansAtBreakpoint(breakpoint, config, columns)

    config.forEach((field, index) => {
      const name = String(field.name)

      if (!result[name]) {
        result[name] = {} as Record<ApnaFormBreakpoint, number>
      }

      result[name][breakpoint] = spans[index] ?? FULL_WIDTH_SPAN
    })
  }

  return result
}

export function colSpanStyleVarsFromResolved(
  resolved?: Record<ApnaFormBreakpoint, number>
): CSSProperties {
  const style: Record<string, number> = {}

  for (const breakpoint of APNA_FORM_BREAKPOINTS) {
    style[CSS_VAR_BY_BREAKPOINT[breakpoint]] =
      resolved?.[breakpoint] ?? FULL_WIDTH_SPAN
  }

  return style as CSSProperties
}

export function resolveBuilderFieldColSpan(
  config: ApnaFormFieldConfig[],
  index: number,
  columns?: ApnaFormColumns
) {
  return APNA_FORM_BREAKPOINTS.reduce(
    (resolved, breakpoint) => {
      const spans = resolveSpansAtBreakpoint(breakpoint, config, columns)
      resolved[breakpoint] = spans[index] ?? FULL_WIDTH_SPAN
      return resolved
    },
    {} as Record<ApnaFormBreakpoint, number>
  )
}

/** @deprecated Prefer resolveBuilderFieldColSpan when laying out a full builder config. */
export function resolveFieldColSpan(
  field: ApnaFormFieldConfig,
  columns?: ApnaFormColumns
) {
  return APNA_FORM_BREAKPOINTS.reduce(
    (resolved, breakpoint) => {
      resolved[breakpoint] = resolveBaseSpanAtBreakpoint(
        breakpoint,
        field,
        columns
      )
      return resolved
    },
    {} as Record<ApnaFormBreakpoint, number>
  )
}

export function colSpanStyleVars(
  field: ApnaFormFieldConfig,
  columns?: ApnaFormColumns,
  context?: {
    config: ApnaFormFieldConfig[]
    index: number
  }
): CSSProperties {
  const resolved = context
    ? resolveBuilderFieldColSpan(context.config, context.index, columns)
    : resolveFieldColSpan(field, columns)

  const style: Record<string, number> = {}

  for (const breakpoint of APNA_FORM_BREAKPOINTS) {
    style[CSS_VAR_BY_BREAKPOINT[breakpoint]] = resolved[breakpoint]
  }

  return style as CSSProperties
}
