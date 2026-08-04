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

function renderLazyField<T extends FieldValues>(field: ApnaFormFieldConfig<T>) {
  if (field.type === "editor") {
    return (
      <Suspense fallback={<ApnaFormBuilderFieldSkeleton type="editor" />}>
        <LazyEditorField field={field as ApnaFormFieldConfig} />
      </Suspense>
    )
  }

  if (field.type === "media") {
    return (
      <Suspense fallback={<ApnaFormBuilderFieldSkeleton type="media" />}>
        <LazyMediaField field={field as ApnaFormFieldConfig} />
      </Suspense>
    )
  }

  if (field.type === "upload") {
    return (
      <Suspense fallback={<ApnaFormBuilderFieldSkeleton type="upload" />}>
        <LazyUploadField field={field as ApnaFormFieldConfig} />
      </Suspense>
    )
  }

  return renderBuilderField(field)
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
  const { watch } = useFormContext<T>()
  const values = watch()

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
            {renderLazyField(field)}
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
