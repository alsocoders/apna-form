import * as React from "react"
import { lazy, Suspense, useMemo } from "react"
import { useFormContext, type FieldValues } from "react-hook-form"

import { ApnaForm } from "../core/apna-form"
import type { ApnaFormProps } from "../core/types"
import { defaultClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"
import { renderBuilderField } from "./apna-form-builder-fields"
import { ApnaFormBuilderFieldSkeleton } from "./apna-form-builder-skeleton"
import type { ApnaFormFieldConfig } from "./apna-form-builder.types"
import {
  colSpanStyleVarsFromResolved,
  resolveBuilderGridColSpans,
  type ApnaFormColumns,
} from "./apna-form-layout"

export type { ApnaFormFieldConfig, ApnaFormFieldType } from "./apna-form-builder.types"
export type {
  ApnaFormBreakpoint,
  ApnaFormColSpan,
  ApnaFormColumns,
  ApnaFormResponsiveValue,
} from "./apna-form-layout"
export {
  resolveBuilderFieldColSpan,
  resolveBuilderGridColSpans,
  resolveFieldColSpan,
} from "./apna-form-layout"

const LazyEditorField = lazy(() => import("./apna-form-builder-editor-field"))
const LazyMediaField = lazy(() => import("./apna-form-builder-media-field"))
const LazyUploadField = lazy(() => import("./apna-form-builder-upload-field"))

export type ApnaFormBuilderClassNames = {
  grid?: string
  field?: string
}

export type ApnaFormBuilderProps<T extends FieldValues> = Omit<
  ApnaFormProps<T>,
  "children"
> & {
  config: ApnaFormFieldConfig<T>[]
  className?: string
  columns?: ApnaFormColumns
  classNames?: ApnaFormBuilderClassNames
}

function renderLazyField<T extends FieldValues>(
  field: ApnaFormFieldConfig<T>,
  values?: T
) {
  const anyField = field as Record<string, unknown>
  const extraProps = (typeof field.props === "function" && values
    ? field.props(values)
    : (field.props ?? {})) as Record<string, unknown>

  const options = (typeof field.options === "function" && values
    ? field.options(values)
    : (extraProps.options ?? anyField.options)) as unknown[] | undefined

  const placeholder = (typeof field.placeholder === "function" && values
    ? field.placeholder(values)
    : (extraProps.placeholder ?? anyField.placeholder)) as string | undefined

  const resolvedField = (values &&
  (typeof field.props === "function" ||
    typeof field.options === "function" ||
    typeof field.placeholder === "function")
    ? {
        ...field,
        props: extraProps,
        options,
        placeholder,
      }
    : field) as ApnaFormFieldConfig<T>

  if (resolvedField.type === "editor") {
    return (
      <Suspense fallback={<ApnaFormBuilderFieldSkeleton type="editor" />}>
        <LazyEditorField field={resolvedField as ApnaFormFieldConfig} />
      </Suspense>
    )
  }

  if (resolvedField.type === "media") {
    return (
      <Suspense fallback={<ApnaFormBuilderFieldSkeleton type="media" />}>
        <LazyMediaField field={resolvedField as ApnaFormFieldConfig} />
      </Suspense>
    )
  }

  if (resolvedField.type === "upload") {
    return (
      <Suspense fallback={<ApnaFormBuilderFieldSkeleton type="upload" />}>
        <LazyUploadField field={resolvedField as ApnaFormFieldConfig} />
      </Suspense>
    )
  }

  return renderBuilderField(resolvedField, values)
}

function isBuilderFieldVisible<T extends FieldValues>(
  field: ApnaFormFieldConfig<T>,
  values: T
) {
  return !field.showWhen || field.showWhen(values)
}

function ApnaFormBuilderGrid<T extends FieldValues>({
  config,
  columns,
  classNames,
}: {
  config: ApnaFormFieldConfig<T>[]
  columns?: ApnaFormColumns
  classNames?: ApnaFormBuilderClassNames
}) {
  const { watch, setValue } = useFormContext<T>()
  const values = watch()

  const prevValuesRef = React.useRef<T>(values)
  const isInitialMount = React.useRef(true)

  React.useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      prevValuesRef.current = values
      return
    }

    const prev = prevValuesRef.current
    if (prev) {
      for (const field of config) {
        if (field.dependsOn) {
          const deps = Array.isArray(field.dependsOn)
            ? field.dependsOn
            : [field.dependsOn]
          const hasChanged = deps.some((dep) => {
            const currentVal = values[dep as keyof T]
            const prevVal = prev[dep as keyof T]
            return currentVal !== prevVal
          })
          if (hasChanged) {
            setValue(field.name as any, ("" as any), {
              shouldDirty: true,
              shouldValidate: true,
            })
            if (field.onDependencyChange) {
              field.onDependencyChange(values, prev)
            }
          }
        } else if (field.resetWhen) {
          if (field.resetWhen(values, prev)) {
            setValue(field.name as any, ("" as any), {
              shouldDirty: true,
              shouldValidate: true,
            })
            if (field.onDependencyChange) {
              field.onDependencyChange(values, prev)
            }
          }
        }
      }
    }
    prevValuesRef.current = values
  }, [config, values, setValue])

  const visibleConfig = useMemo(
    () => config.filter((field) => isBuilderFieldVisible(field, values)),
    [config, values]
  )

  const spanMap = useMemo(
    () =>
      resolveBuilderGridColSpans(
        visibleConfig as ApnaFormFieldConfig[],
        columns
      ),
    [visibleConfig, columns]
  )

  return (
    <>
      {config.map((field) => {
        if (!isBuilderFieldVisible(field, values)) {
          return null
        }

        const fieldName = String(field.name)

        return (
          <div
            key={fieldName}
            className={cn(defaultClassNames.builderField, classNames?.field)}
            style={colSpanStyleVarsFromResolved(spanMap[fieldName])}
          >
            {renderLazyField(field, values)}
          </div>
        )
      })}
    </>
  )
}

export function ApnaFormBuilder<T extends FieldValues>({
  config,
  className,
  columns,
  classNames,
  children,
  ...formProps
}: ApnaFormBuilderProps<T> & { children?: React.ReactNode }) {
  return (
    <ApnaForm {...formProps} className={cn(defaultClassNames.builder, className)}>
      <div className={cn(defaultClassNames.builderGrid, classNames?.grid)}>
        <ApnaFormBuilderGrid
          config={config}
          columns={columns}
          classNames={classNames}
        />
      </div>
      {children}
    </ApnaForm>
  )
}
