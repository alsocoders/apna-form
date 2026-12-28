import * as React from "react"
import {
  Controller,
  useFormContext,
  useFormState,
  useWatch,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import {
  defaultClassNames,
  mergeClassNames,
} from "../styles/default-class-names"
import { cn } from "../utils/cn"
import type { ApnaFormFieldProps } from "./types"

export function ApnaFormField<
  T extends FieldValues = FieldValues,
  TName extends FieldPath<T> = FieldPath<T>,
>({ name, render, children }: ApnaFormFieldProps<T, TName>) {
  const { control } = useFormContext<T>()

  const controllerRender: ControllerProps<T, TName>["render"] = (
    controllerProps
  ) => {
    if (render) {
      return <>{render(controllerProps as never)}</>
    }

    if (children) {
      return <>{children}</>
    }

    return <></>
  }

  return <Controller name={name} control={control} render={controllerRender} />
}

export function ApnaFormItem({
  className,
  classNames,
  children,
}: {
  className?: string
  classNames?: Partial<typeof defaultClassNames>
  children: React.ReactNode
}) {
  const mergedClassNames = React.useMemo(
    () => mergeClassNames(defaultClassNames, classNames),
    [classNames]
  )

  return (
    <div className={cn(mergedClassNames.item, className)}>{children}</div>
  )
}

export function ApnaFormLabel({
  className,
  classNames,
  htmlFor,
  children,
  required,
}: {
  className?: string
  classNames?: Partial<typeof defaultClassNames>
  htmlFor?: string
  children: React.ReactNode
  required?: boolean
}) {
  const mergedClassNames = React.useMemo(
    () => mergeClassNames(defaultClassNames, classNames),
    [classNames]
  )

  return (
    <label htmlFor={htmlFor} className={cn(mergedClassNames.label, className)}>
      {children}
      {required ? (
        <span className="apna-form-label__required text-red-500 font-bold ml-0.5"> *</span>
      ) : null}
    </label>
  )
}

export function ApnaFormControl({
  className,
  classNames,
  children,
}: {
  className?: string
  classNames?: Partial<typeof defaultClassNames>
  children: React.ReactNode
}) {
  const mergedClassNames = React.useMemo(
    () => mergeClassNames(defaultClassNames, classNames),
    [classNames]
  )

  return (
    <div className={cn(mergedClassNames.control, className)}>{children}</div>
  )
}

export function ApnaFormMessage({
  className,
  classNames,
  children,
}: {
  className?: string
  classNames?: Partial<typeof defaultClassNames>
  children?: React.ReactNode
}) {
  const mergedClassNames = React.useMemo(
    () => mergeClassNames(defaultClassNames, classNames),
    [classNames]
  )

  if (!children) {
    return null
  }

  return (
    <p role="alert" className={cn(mergedClassNames.message, className)}>
      {children}
    </p>
  )
}

export function ApnaFormDescription({
  className,
  classNames,
  children,
}: {
  className?: string
  classNames?: Partial<typeof defaultClassNames>
  children?: React.ReactNode
}) {
  const mergedClassNames = React.useMemo(
    () => mergeClassNames(defaultClassNames, classNames),
    [classNames]
  )

  if (!children) {
    return null
  }

  return (
    <p className={cn(mergedClassNames.description, className)}>{children}</p>
  )
}

export function ApnaFormStatus({
  className,
  classNames,
  dirtyLabel = "Unsaved changes",
  savedLabel = "All changes saved",
  validatingLabel = "Validating…",
  showSaved = false,
  showValidating = false,
}: {
  className?: string
  classNames?: Partial<typeof defaultClassNames>
  dirtyLabel?: string
  savedLabel?: string
  validatingLabel?: string
  /** Show a success badge after submit when the form is no longer dirty */
  showSaved?: boolean
  /** Show a badge while async validation is in progress */
  showValidating?: boolean
}) {
  const { isDirty, isSubmitSuccessful, isValidating } = useFormState()
  const mergedClassNames = React.useMemo(
    () => mergeClassNames(defaultClassNames, classNames),
    [classNames]
  )

  if (showValidating && isValidating) {
    return (
      <span
        className={cn(
          mergedClassNames.status,
          "apna-form-status--validating",
          className
        )}
      >
        {validatingLabel}
      </span>
    )
  }

  if (isDirty) {
    return (
      <span
        className={cn(
          mergedClassNames.status,
          mergedClassNames.statusDirty,
          className
        )}
      >
        {dirtyLabel}
      </span>
    )
  }

  if (showSaved && isSubmitSuccessful) {
    return (
      <span
        className={cn(
          mergedClassNames.status,
          "apna-form-status--saved",
          className
        )}
      >
        {savedLabel}
      </span>
    )
  }

  return null
}

export function useApnaFormWatch<T extends FieldValues>(
  names?: FieldPath<T> | FieldPath<T>[]
) {
  const { control } = useFormContext<T>()
  const watched = useWatch({ control, name: names as never })

  if (Array.isArray(names) && names.length === 1) {
    return Array.isArray(watched) ? watched[0] : watched
  }

  return watched
}

export function ApnaFormWatch<T extends FieldValues>({
  names,
  children,
}: {
  names?: FieldPath<T> | FieldPath<T>[]
  children: (values: unknown) => React.ReactNode
}) {
  const watched = useApnaFormWatch<T>(names)
  return <>{children(watched)}</>
}
