declare module "@alsocoder/apna-media-library" {
  import type * as React from "react"

  export type ApnaMediaImageFieldProps = {
    label?: string
    value?: string
    onChange?: (url: string) => void
    folder?: string
    disabled?: boolean
    className?: string
  }

  export const ApnaMediaImageField: React.ComponentType<ApnaMediaImageFieldProps>
}
