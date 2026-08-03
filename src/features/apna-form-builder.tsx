import * as React from "react"
import { lazy, Suspense } from "react"
import type { FieldValues } from "react-hook-form"

import { ApnaForm } from "../core/apna-form"
import type { ApnaFormProps } from "../core/types"
import { defaultClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"
import { renderBuilderField } from "./apna-form-builder-fields"
import { ApnaFormBuilderFieldSkeleton } from "./apna-form-builder-skeleton"
import type { ApnaFormFieldConfig } from "./apna-form-builder.types"
import { colSpanStyleVars, type ApnaFormColumns } from "./apna-form-layout"

export type { ApnaFormFieldConfig, ApnaFormFieldType } from "./apna-form-builder.types"
export type {
  ApnaFormBreakpoint,
  ApnaFormColSpan,
  ApnaFormColumns,
  ApnaFormResponsiveValue,
} from "./apna-form-layout"
export { resolveFieldColSpan } from "./apna-form-layout"

const LazyEditorField = lazy(() => import("./apna-form-builder-editor-field"))
const LazyMediaField = lazy(() => import("./apna-form-builder-media-field"))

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

  return renderBuilderField(field)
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
        {config.map((field) => (
          <div
            key={String(field.name)}
            className={cn(defaultClassNames.builderField, classNames?.field)}
            style={colSpanStyleVars(field as ApnaFormFieldConfig, columns)}
          >
            {renderLazyField(field)}
          </div>
        ))}
      </div>
      {children}
    </ApnaForm>
  )
}
