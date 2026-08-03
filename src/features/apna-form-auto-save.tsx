import * as React from "react"
import { useFormContext, useWatch } from "react-hook-form"
import type { FieldValues } from "react-hook-form"

import type { ApnaFormAutoSaveHandler } from "../core/types"

function useDebouncedValue<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = React.useState(value)

  React.useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

export function ApnaFormAutoSave<T extends FieldValues>({
  debounceMs,
  onAutoSave,
}: {
  debounceMs: number
  onAutoSave: ApnaFormAutoSaveHandler<T>
}) {
  const { formState, getValues } = useFormContext<T>()
  const values = useWatch<T>()
  const debouncedValues = useDebouncedValue(values, debounceMs)
  const isFirstRun = React.useRef(true)

  React.useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false
      return
    }

    if (!formState.isDirty || formState.isSubmitting) {
      return
    }

    void onAutoSave(getValues(), {
      isDirty: formState.isDirty,
      isSubmitting: formState.isSubmitting,
    })
  }, [
    debouncedValues,
    formState.isDirty,
    formState.isSubmitting,
    getValues,
    onAutoSave,
  ])

  return null
}
