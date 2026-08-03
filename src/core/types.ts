import type * as React from "react"
import type {
  ControllerProps,
  DefaultValues,
  FieldErrors,
  FieldPath,
  FieldValues,
  Resolver,
  UseFormReturn,
  ValidationMode,
} from "react-hook-form"
import type { z } from "zod"

import type { ApnaFormClassNames } from "../styles/default-class-names"

export type ApnaFormValues = FieldValues

export type ApnaFormSubmitHandler<T extends FieldValues> = (
  values: T
) => void | Promise<void>

export type ApnaFormErrorHandler<T extends FieldValues> = (
  errors: FieldErrors<T>
) => void

export type ApnaFormAutoSaveHandler<T extends FieldValues> = (
  values: T,
  meta: { isDirty: boolean; isSubmitting: boolean }
) => void | Promise<void>

export type ApnaFormProps<T extends FieldValues> = {
  children: React.ReactNode
  onSubmit: ApnaFormSubmitHandler<T>
  onError?: ApnaFormErrorHandler<T>
  schema?: z.ZodType<T, unknown>
  resolver?: Resolver<T>
  defaultValues?: DefaultValues<T>
  mode?: keyof ValidationMode
  className?: string
  classNames?: ApnaFormClassNames
  id?: string
  method?: "get" | "post"
  action?: string
  enableAutoSave?: boolean
  autoSaveDebounceMs?: number
  onAutoSave?: ApnaFormAutoSaveHandler<T>
  shouldUnregister?: boolean
  /** Reset dirty state after successful submit (values become new baseline) */
  resetOnSubmit?: boolean
} & Omit<
  React.FormHTMLAttributes<HTMLFormElement>,
  "onSubmit" | "onError" | "children" | "className" | "defaultValue" | "autoSave"
>

export type ApnaFormFieldProps<
  T extends FieldValues = FieldValues,
  TName extends FieldPath<T> = FieldPath<T>,
> = {
  name: TName
  children?: React.ReactNode
  render?: ControllerProps<T, TName>["render"]
}

export type ApnaFormConnectedFieldProps<T extends FieldValues> = {
  name: FieldPath<T>
  showWhen?: (values: T) => boolean
  className?: string
}

export type UseApnaFormReturn<T extends FieldValues> = UseFormReturn<T> & {
  submit: () => Promise<void>
  resetForm: (values?: DefaultValues<T>) => void
}

export type ApnaFormStepsContextValue = {
  currentStep: number
  totalSteps: number
  goNext: () => Promise<boolean>
  goPrev: () => void
  goToStep: (index: number) => Promise<boolean>
  isFirstStep: boolean
  isLastStep: boolean
}
