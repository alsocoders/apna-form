import { useEffect, useMemo, useRef, useState } from "react"
import { ApnaInput, type ApnaInputProps } from "@alsocoder/apna-input"
import { ApnaSelect } from "@alsocoder/apna-select"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapApnaFieldError } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import { cn } from "../utils/cn"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormUnitOption = {
  value: string
  label: string
  singularLabel?: string
  multiplier?: number
}

export type ApnaFormUnitInputProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaInputProps,
      "name" | "value" | "onValueChange" | "onBlur" | "error" | "errorText" | "right"
    > & {
      name: FieldPath<T>
      units: ApnaFormUnitOption[]
      mode?: "number" | "text"
      defaultUnit?: string
    }

function pickInitialNumberUnit(
  rawValue: unknown,
  units: ApnaFormUnitOption[],
  defaultUnit?: string
): { displayNum: string; unitValue: string } {
  const fallbackUnit = defaultUnit || units[0]?.value || ""
  if (rawValue === undefined || rawValue === null || String(rawValue).trim() === "") {
    return { displayNum: "", unitValue: fallbackUnit }
  }
  const numeric = Number(rawValue)
  if (Number.isNaN(numeric) || numeric === 0) {
    return { displayNum: rawValue === 0 || rawValue === "0" ? "0" : "", unitValue: fallbackUnit }
  }

  // Pick the largest unit that divides evenly (e.g. 24 months -> 2 Years, 18 months -> 18 Months)
  const sorted = [...units].sort((a, b) => (b.multiplier ?? 1) - (a.multiplier ?? 1))
  for (const unit of sorted) {
    const mult = unit.multiplier ?? 1
    if (mult > 0 && numeric >= mult && numeric % mult === 0) {
      return { displayNum: String(numeric / mult), unitValue: unit.value }
    }
  }

  const base = units.find((u) => (u.multiplier ?? 1) === 1) ?? units[0]
  return {
    displayNum: String(numeric / (base?.multiplier ?? 1)),
    unitValue: base?.value ?? fallbackUnit,
  }
}

function parseTextDuration(
  rawValue: unknown,
  units: ApnaFormUnitOption[],
  defaultUnit?: string
): { displayNum: string; unitValue: string } {
  const fallbackUnit = defaultUnit || units[0]?.value || ""
  if (rawValue === undefined || rawValue === null || String(rawValue).trim() === "") {
    return { displayNum: "", unitValue: fallbackUnit }
  }
  const str = String(rawValue).trim()
  const match = str.match(/^(\d+(?:\.\d+)?)\s*([a-zA-Z]+)?/)
  if (!match) {
    return { displayNum: str, unitValue: fallbackUnit }
  }
  const numPart = match[1]
  const wordPart = (match[2] || "").toLowerCase()
  const matched = units.find((u) => {
    const val = u.value.toLowerCase()
    const lbl = u.label.toLowerCase()
    const sgl = (u.singularLabel || lbl.replace(/s$/i, "")).toLowerCase()
    return (
      wordPart === val ||
      wordPart === lbl ||
      wordPart === sgl ||
      (wordPart && (val.startsWith(wordPart) || lbl.startsWith(wordPart)))
    )
  })
  return { displayNum: numPart, unitValue: matched?.value ?? fallbackUnit }
}

function formatTextDuration(numStr: string, unit: ApnaFormUnitOption | undefined): string {
  const clean = numStr.trim()
  if (!clean) return ""
  if (!unit) return clean
  const n = Number(clean)
  const singular = unit.singularLabel || unit.label.replace(/s$/i, "")
  const label = !Number.isNaN(n) && n === 1 ? singular : unit.label
  return `${clean} ${label}`
}

function UnitInputInner({
  units,
  mode = "number",
  defaultUnit,
  fieldValue,
  onFieldChange,
  onFieldBlur,
  error,
  errorText,
  disabled,
  ...inputProps
}: Omit<ApnaInputProps, "value" | "onValueChange" | "onBlur" | "right"> & {
  units: ApnaFormUnitOption[]
  mode?: "number" | "text"
  defaultUnit?: string
  fieldValue: unknown
  onFieldChange: (val: unknown) => void
  onFieldBlur: () => void
}) {
  const initial = useMemo(
    () =>
      mode === "text"
        ? parseTextDuration(fieldValue, units, defaultUnit)
        : pickInitialNumberUnit(fieldValue, units, defaultUnit),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const [displayNum, setDisplayNum] = useState(initial.displayNum)
  const [unitValue, setUnitValue] = useState(initial.unitValue)
  const lastEmittedRef = useRef<unknown>(fieldValue)

  // Re-sync when form resets or edit record loads asynchronously
  useEffect(() => {
    if (fieldValue === lastEmittedRef.current) return
    lastEmittedRef.current = fieldValue
    const parsed =
      mode === "text"
        ? parseTextDuration(fieldValue, units, defaultUnit)
        : pickInitialNumberUnit(fieldValue, units, defaultUnit)
    setDisplayNum(parsed.displayNum)
    setUnitValue(parsed.unitValue)
  }, [fieldValue, mode, units, defaultUnit])

  const emitValue = (nextNum: string, nextUnitVal: string) => {
    const unit = units.find((u) => u.value === nextUnitVal) ?? units[0]
    let nextStored: unknown
    if (mode === "text") {
      nextStored = formatTextDuration(nextNum, unit)
    } else {
      const trimmed = nextNum.trim()
      if (trimmed === "") {
        nextStored = ""
      } else {
        const parsed = Number(trimmed)
        nextStored = Number.isNaN(parsed) ? "" : parsed * (unit?.multiplier ?? 1)
      }
    }
    lastEmittedRef.current = nextStored
    onFieldChange(nextStored)
  }

  const handleNumberChange = (nextNum: string) => {
    setDisplayNum(nextNum)
    emitValue(nextNum, unitValue)
  }

  const handleUnitChange = (nextUnitVal: string) => {
    setUnitValue(nextUnitVal)
    emitValue(displayNum, nextUnitVal)
  }

  const activeUnit = units.find((u) => u.value === unitValue) ?? units[0]
  const trimmedNum = displayNum.trim()
  const parsedNum = Number(trimmedNum)
  const isSingular = trimmedNum !== "" && !Number.isNaN(parsedNum) && parsedNum === 1
  const getDisplayLabel = (u: ApnaFormUnitOption) =>
    isSingular ? u.singularLabel || u.label.replace(/s$/i, "") : u.label

  const rightControl =
    units.length <= 1 ? (
      <span
        style={{
          fontSize: "0.8125rem",
          fontWeight: 500,
          whiteSpace: "nowrap",
          userSelect: "none",
        }}
      >
        {activeUnit ? getDisplayLabel(activeUnit) : ""}
      </span>
    ) : (
      <ApnaSelect
        value={unitValue}
        disabled={disabled}
        clearable={false}
        searchThreshold={99}
        align="end"
        onValueChange={(val) => handleUnitChange(String(val))}
        options={units.map((u) => ({ value: u.value, label: getDisplayLabel(u) }))}
        contentClassName="apna-unit-select-content"
        classNames={{
          field: "apna-unit-select-field",
          trigger: "apna-unit-select-trigger",
          triggerLabel: "apna-unit-select-label",
          chevron: "apna-unit-select-chevron",
          content: "apna-unit-select-content",
        }}
      />
    )

  return (
    <ApnaInput
      {...inputProps}
      type={mode === "number" ? "number" : "text"}
      disabled={disabled}
      value={displayNum}
      onValueChange={handleNumberChange}
      onBlur={onFieldBlur}
      error={error}
      errorText={errorText}
      right={rightControl}
      classNames={
        units.length > 1
          ? {
              ...inputProps.classNames,
              right: cn("apna-input-adornment--unit", inputProps.classNames?.right),
            }
          : inputProps.classNames
      }
    />
  )
}

export function ApnaFormUnitInput<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  units,
  mode = "number",
  defaultUnit,
  ...props
}: ApnaFormUnitInputProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(fieldProps, { field, fieldState }) => {
        const err = mapApnaFieldError(fieldState)
        const { units: _u, mode: _m, defaultUnit: _d, ...rest } = fieldProps as Record<string, unknown>
        return (
          <UnitInputInner
            {...(rest as Omit<ApnaInputProps, "value" | "onValueChange" | "onBlur" | "right">)}
            units={units}
            mode={mode}
            defaultUnit={defaultUnit}
            fieldValue={field.value}
            onFieldChange={field.onChange}
            onFieldBlur={field.onBlur}
            error={err.error}
            errorText={err.errorText}
          />
        )
      }}
      {...props}
    />
  )
}
