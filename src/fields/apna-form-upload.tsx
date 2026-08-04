import {
  ApnaUpload,
  type ApnaUploadFn,
  type ApnaUploadProps,
} from "@alsocoder/apna-upload"
import type { FieldPath, FieldValues } from "react-hook-form"

import { mapApnaFieldError } from "../adapters/connect-field"
import type { ApnaFormConnectedFieldProps } from "../core/types"
import {
  resolveApnaFormUploadProps,
  useApnaFormUploadContext,
} from "../features/apna-form-upload-context"
import { ApnaFormConnectedField } from "./create-connected-field"

export type ApnaFormUploadProps<T extends FieldValues = FieldValues> =
  ApnaFormConnectedFieldProps<T> &
    Omit<
      ApnaUploadProps,
      "name" | "value" | "onChange" | "onBlur" | "error" | "errorText" | "upload"
    > & {
      name: FieldPath<T>
      upload?: ApnaUploadFn
    }

export function ApnaFormUpload<T extends FieldValues = FieldValues>({
  name,
  showWhen,
  upload,
  ...props
}: ApnaFormUploadProps<T>) {
  const uploadContext = useApnaFormUploadContext()

  return (
    <ApnaFormConnectedField
      name={name}
      showWhen={showWhen}
      render={(_fieldProps, { field, fieldState }) => {
        const resolved = resolveApnaFormUploadProps(
          { ...props, upload },
          uploadContext
        )
        const errors = mapApnaFieldError(fieldState)

        if (!resolved.upload) {
          return (
            <p className="apna-form-builder-field-error">
              Pass an `upload` function on ApnaForm / ApnaFormBuilder or in field
              props.
            </p>
          )
        }

        const { upload: uploadFn, ...uploadProps } = resolved

        return (
          <ApnaUpload
            {...uploadProps}
            upload={uploadFn}
            name={field.name}
            value={field.value as ApnaUploadProps["value"]}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={errors.error}
            errorText={errors.errorText}
          />
        )
      }}
      {...props}
    />
  )
}
