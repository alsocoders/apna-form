import * as React from "react"
import { lazy, Suspense } from "react"
import type { FieldPath, FieldValues } from "react-hook-form"

import type { ApnaFormConnectedFieldProps } from "../core/types"
import { ApnaFormConnectedField } from "./create-connected-field"
import { ApnaFormBuilderFieldSkeleton } from "../features/apna-form-builder-skeleton"
import { importMediaLibrary } from "../utils/import-media-library"

function MediaPickerUnavailable() {
  return (
    <p className="apna-form-builder-field-error">
      Install @alsocoder/apna-media-library and wrap your app with ApnaMediaProvider
      to use media fields.
    </p>
  )
}

const LazyMediaImageField = lazy(async () => {
  try {
    const mod = await importMediaLibrary()
    return { default: mod.ApnaMediaImageField }
  } catch {
    return { default: MediaPickerUnavailable }
  }
})

export type ApnaFormMediaPickerProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> & {
    name: FieldPath<T>
    label?: string
    folder?: string
    disabled?: boolean
    className?: string
  }

export function ApnaFormMediaPicker<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  folder = "misc",
  disabled,
  className,
  label,
}: ApnaFormMediaPickerProps<T>) {
  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(_fieldProps, { field }) => (
        <Suspense fallback={<ApnaFormBuilderFieldSkeleton type="media" />}>
          <LazyMediaImageField
            label={label}
            folder={folder}
            value={(field.value ?? "") as string}
            onChange={field.onChange}
            disabled={disabled}
            className={className}
          />
        </Suspense>
      )}
    />
  )
}
