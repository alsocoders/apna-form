import type { ApnaFormFieldType } from "./apna-form-builder.types"

const SKELETON_HEIGHT: Partial<Record<ApnaFormFieldType, string>> = {
  editor: "360px",
  media: "120px",
  upload: "120px",
}

export function ApnaFormBuilderFieldSkeleton({
  type,
}: {
  type: ApnaFormFieldType
}) {
  return (
    <div
      className="apna-form-builder-field-skeleton"
      style={{ minHeight: SKELETON_HEIGHT[type] ?? "2.5rem" }}
      aria-hidden
    />
  )
}
