import type { ControllerFieldState } from "react-hook-form"

export function resolveFieldErrorMessage(
  error: string | Error | null | undefined,
  errorText?: string
) {
  if (errorText) {
    return errorText
  }

  if (!error) {
    return undefined
  }

  return typeof error === "string" ? error : error.message
}

export function mapApnaFieldError(fieldState: ControllerFieldState) {
  const message = fieldState.error?.message
  return {
    error: message ?? null,
    errorText: message,
  }
}

type ConnectedField = {
  name: string
  value: unknown
  onChange: (value: unknown) => void
  onBlur: () => void
}

const EMPTY_EDITOR_HTML = /^(?:<p><\/p>|<p><br\s*\/?><\/p>)$/i

export function normalizeEditorHtml(html: string): string {
  const trimmed = html.trim()
  if (!trimmed || EMPTY_EDITOR_HTML.test(trimmed)) {
    return ""
  }
  return html
}

export function mapValueChangeFieldProps<TValue>(
  field: ConnectedField,
  fieldState: ControllerFieldState,
  value?: TValue
) {
  const errors = mapApnaFieldError(fieldState)

  return {
    name: field.name,
    value: (value ?? field.value ?? "") as TValue,
    onValueChange: field.onChange,
    onBlur: field.onBlur,
    ...errors,
  }
}

export function mapOtpFieldProps(
  field: ConnectedField,
  fieldState: ControllerFieldState
) {
  const errors = mapApnaFieldError(fieldState)

  return {
    name: field.name,
    value: (field.value ?? "") as string,
    onValueChange: field.onChange,
    onBlur: field.onBlur,
    error: errors.error,
    errorText: errors.errorText,
    invalid: fieldState.invalid || undefined,
    invalidMessage: errors.errorText,
  }
}

export function mapEditorFieldProps(
  field: ConnectedField,
  fieldState: ControllerFieldState
) {
  const errors = mapApnaFieldError(fieldState)
  const storedValue = (field.value ?? "") as string
  // TipTap empty doc is "<p></p>" but forms store "". Without this, HTML mode
  // syncs from value="" and wipes the draft right after toggling.
  const editorValue = storedValue || "<p></p>"

  return {
    name: field.name,
    value: editorValue,
    onChange: (html: string) => {
      const normalized = normalizeEditorHtml(html)
      const current = normalizeEditorHtml(storedValue)
      if (normalized === current) {
        return
      }
      field.onChange(normalized)
    },
    onBlur: field.onBlur,
    ...errors,
  }
}

export function mapSelectFieldProps(
  field: ConnectedField,
  fieldState: ControllerFieldState
) {
  const errors = mapApnaFieldError(fieldState)

  return {
    name: field.name,
    value: field.value as string | string[],
    onValueChange: field.onChange,
    onBlur: field.onBlur,
    fieldError: errors.error,
    fieldErrorText: errors.errorText,
  }
}
