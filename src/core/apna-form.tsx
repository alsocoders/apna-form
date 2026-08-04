import * as React from "react"
import {
  FormProvider,
  useForm,
  useFormContext,
  type DefaultValues,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { createZodResolver } from "../resolvers/zod"
import {
  defaultClassNames,
  mergeClassNames,
} from "../styles/default-class-names"
import { cn } from "../utils/cn"
import { ApnaFormAutoSave } from "../features/apna-form-auto-save"
import { ApnaFormUploadProvider } from "../features/apna-form-upload-context"
import type {
  ApnaFormProps,
  UseApnaFormReturn,
} from "./types"

export function useApnaForm<
  T extends FieldValues = FieldValues,
>(): UseApnaFormReturn<T> {
  const methods = useFormContext<T>()

  const submit = React.useCallback(async () => {
    await methods.handleSubmit(() => undefined)()
  }, [methods])

  const resetForm = React.useCallback(
    (values?: DefaultValues<T>) => {
      methods.reset(values)
    },
    [methods]
  )

  return {
    ...methods,
    submit,
    resetForm,
  }
}

export function ApnaForm<T extends FieldValues>({
  children,
  onSubmit,
  onError,
  schema,
  resolver,
  defaultValues,
  mode = "onSubmit",
  className,
  classNames,
  id,
  method,
  action,
  enableAutoSave = false,
  autoSaveDebounceMs = 800,
  onAutoSave,
  shouldUnregister,
  resetOnSubmit = false,
  upload,
  transformUploadResult,
  defaultUploadProps,
  ...formProps
}: ApnaFormProps<T>) {
  const mergedClassNames = React.useMemo(
    () => mergeClassNames(defaultClassNames, classNames),
    [classNames]
  )

  const resolvedResolver = React.useMemo(() => {
    if (resolver) {
      return resolver
    }

    if (schema) {
      return createZodResolver(schema)
    }

    return undefined
  }, [resolver, schema])

  const methods = useForm<T>({
    defaultValues,
    mode,
    resolver: resolvedResolver,
    shouldUnregister,
  })

  const handleSubmit = methods.handleSubmit(
    async (values) => {
      await onSubmit(values)
      if (resetOnSubmit) {
        methods.reset(values)
      }
    },
    onError
  )

  return (
    <FormProvider {...methods}>
      <ApnaFormUploadProvider
        upload={upload}
        transformUploadResult={transformUploadResult}
        defaultUploadProps={defaultUploadProps}
      >
        <form
          id={id}
          method={method}
          action={action}
          noValidate
          className={cn(mergedClassNames.form, className)}
          onSubmit={handleSubmit}
          {...formProps}
        >
          {enableAutoSave && onAutoSave ? (
            <ApnaFormAutoSave
              debounceMs={autoSaveDebounceMs}
              onAutoSave={onAutoSave}
            />
          ) : null}
          {children}
        </form>
      </ApnaFormUploadProvider>
    </FormProvider>
  )
}

export type ApnaFormFieldName<T extends FieldValues> = FieldPath<T>
