import * as React from "react"

import type { ApnaFormStepsContextValue } from "./types"

export const ApnaFormStepsContext =
  React.createContext<ApnaFormStepsContextValue | null>(null)

export function useApnaFormSteps() {
  const context = React.useContext(ApnaFormStepsContext)

  if (!context) {
    throw new Error("useApnaFormSteps must be used within ApnaFormSteps")
  }

  return context
}
