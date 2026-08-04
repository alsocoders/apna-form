import * as React from "react"
import type {
  ApnaUploadFn,
  ApnaUploadProps,
  ApnaUploadTransformResult,
} from "@alsocoder/apna-upload"

export type ApnaFormDefaultUploadProps = Partial<
  Pick<
    ApnaUploadProps,
    | "accept"
    | "multiple"
    | "maxFiles"
    | "maxSize"
    | "resultMode"
    | "beforeUpload"
    | "transformResult"
    | "placeholder"
    | "onError"
    | "onUploaded"
    | "onRemoved"
    | "onUploading"
    | "validate"
    | "renderPreview"
    | "enablePdfPreview"
    | "enablePaste"
    | "enableReorder"
  >
>

type ApnaFormUploadContextValue = {
  upload?: ApnaUploadFn
  transformUploadResult?: ApnaUploadTransformResult
  defaults?: ApnaFormDefaultUploadProps
}

const ApnaFormUploadContext =
  React.createContext<ApnaFormUploadContextValue | null>(null)

export function ApnaFormUploadProvider({
  upload,
  transformUploadResult,
  defaultUploadProps,
  children,
}: {
  upload?: ApnaUploadFn
  transformUploadResult?: ApnaUploadTransformResult
  defaultUploadProps?: ApnaFormDefaultUploadProps
  children: React.ReactNode
}) {
  const value = React.useMemo(
    () => ({ upload, transformUploadResult, defaults: defaultUploadProps }),
    [upload, transformUploadResult, defaultUploadProps]
  )

  return (
    <ApnaFormUploadContext.Provider value={value}>
      {children}
    </ApnaFormUploadContext.Provider>
  )
}

export function useApnaFormUploadContext() {
  return React.useContext(ApnaFormUploadContext)
}

export function resolveApnaFormUploadProps(
  props: Record<string, unknown>,
  context: ApnaFormUploadContextValue | null
) {
  const defaults = context?.defaults ?? {}

  return {
    ...props,
    upload: (props.upload as ApnaUploadFn | undefined) ?? context?.upload,
    accept: (props.accept as string | undefined) ?? defaults.accept,
    multiple:
      (props.multiple as boolean | undefined) ?? defaults.multiple ?? false,
    maxFiles: (props.maxFiles as number | undefined) ?? defaults.maxFiles,
    maxSize: (props.maxSize as number | undefined) ?? defaults.maxSize,
    resultMode:
      (props.resultMode as ApnaUploadProps["resultMode"] | undefined) ??
      defaults.resultMode ??
      "url",
    beforeUpload:
      (props.beforeUpload as ApnaUploadProps["beforeUpload"] | undefined) ??
      defaults.beforeUpload,
    transformResult:
      (props.transformResult as ApnaUploadTransformResult | undefined) ??
      context?.transformUploadResult ??
      defaults.transformResult,
    placeholder:
      (props.placeholder as string | undefined) ?? defaults.placeholder,
    onError:
      (props.onError as ApnaUploadProps["onError"] | undefined) ??
      defaults.onError,
    onUploaded:
      (props.onUploaded as ApnaUploadProps["onUploaded"] | undefined) ??
      defaults.onUploaded,
    onRemoved:
      (props.onRemoved as ApnaUploadProps["onRemoved"] | undefined) ??
      defaults.onRemoved,
    onUploading:
      (props.onUploading as ApnaUploadProps["onUploading"] | undefined) ??
      defaults.onUploading,
    validate:
      (props.validate as ApnaUploadProps["validate"] | undefined) ??
      defaults.validate,
    renderPreview:
      (props.renderPreview as ApnaUploadProps["renderPreview"] | undefined) ??
      defaults.renderPreview,
    enablePdfPreview:
      (props.enablePdfPreview as boolean | undefined) ??
      defaults.enablePdfPreview,
    enablePaste:
      (props.enablePaste as boolean | undefined) ?? defaults.enablePaste,
    enableReorder:
      (props.enableReorder as boolean | undefined) ?? defaults.enableReorder,
  }
}
