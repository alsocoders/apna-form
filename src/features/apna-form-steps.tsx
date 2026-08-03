import * as React from "react"
import { useFormContext } from "react-hook-form"
import type { FieldPath, FieldValues } from "react-hook-form"

import {
  ApnaFormStepsContext,
  useApnaFormSteps,
} from "../core/apna-form-steps-context"
import { defaultClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"

const ApnaFormStepMarker = Symbol.for("ApnaFormStep")
const ApnaFormStepActionsMarker = Symbol.for("ApnaFormStepActions")

function isApnaFormStep(child: React.ReactNode): child is React.ReactElement<ApnaFormStepProps> {
  return (
    React.isValidElement(child) &&
    (child.type as { apnaFormMarker?: symbol }).apnaFormMarker ===
      ApnaFormStepMarker
  )
}

function isApnaFormStepActions(
  child: React.ReactNode
): child is React.ReactElement {
  return (
    React.isValidElement(child) &&
    (child.type as { apnaFormMarker?: symbol }).apnaFormMarker ===
      ApnaFormStepActionsMarker
  )
}

export function ApnaFormSteps({
  children,
  className,
  onStepChange,
}: {
  children: React.ReactNode
  className?: string
  onStepChange?: (step: number) => void
}) {
  const childNodes = React.Children.toArray(children)
  const steps = childNodes.filter(isApnaFormStep)
  const actions = childNodes.filter(isApnaFormStepActions)

  const [currentStep, setCurrentStep] = React.useState(0)
  const { trigger, clearErrors } = useFormContext()

  const getStepFields = React.useCallback(
    (stepIndex: number) => steps[stepIndex]?.props.fields ?? [],
    [steps]
  )

  const clearErrorsForOtherSteps = React.useCallback(
    (stepIndex: number) => {
      const fieldsToClear = steps.flatMap((step, index) =>
        index === stepIndex ? [] : step.props.fields ?? []
      )

      if (fieldsToClear.length > 0) {
        clearErrors(fieldsToClear)
      }
    },
    [clearErrors, steps]
  )

  const validateStep = React.useCallback(
    async (stepIndex: number) => {
      const fields = getStepFields(stepIndex)

      if (fields.length === 0) {
        return true
      }

      const valid = await trigger(fields)
      clearErrorsForOtherSteps(stepIndex)
      return valid
    },
    [clearErrorsForOtherSteps, getStepFields, trigger]
  )

  const goToStep = React.useCallback(
    async (index: number) => {
      if (index < 0 || index >= steps.length) {
        return false
      }

      if (index > currentStep) {
        const valid = await validateStep(currentStep)
        if (!valid) {
          return false
        }
      }

      if (index > currentStep) {
        const nextFields = getStepFields(index)
        if (nextFields.length > 0) {
          clearErrors(nextFields)
        }
      }

      if (index < currentStep) {
        for (let stepIndex = index + 1; stepIndex < steps.length; stepIndex += 1) {
          const fields = getStepFields(stepIndex)
          if (fields.length > 0) {
            clearErrors(fields)
          }
        }
      }

      setCurrentStep(index)
      onStepChange?.(index)
      return true
    },
    [
      clearErrors,
      currentStep,
      getStepFields,
      onStepChange,
      steps.length,
      validateStep,
    ]
  )

  const goNext = React.useCallback(async () => {
    const valid = await validateStep(currentStep)
    if (!valid) {
      return false
    }

    if (currentStep >= steps.length - 1) {
      return true
    }

    const next = currentStep + 1
    const nextFields = getStepFields(next)
    if (nextFields.length > 0) {
      clearErrors(nextFields)
    }

    setCurrentStep(next)
    onStepChange?.(next)
    return true
  }, [clearErrors, currentStep, getStepFields, onStepChange, steps.length, validateStep])

  const goPrev = React.useCallback(() => {
    const prev = Math.max(0, currentStep - 1)

    for (let stepIndex = prev + 1; stepIndex < steps.length; stepIndex += 1) {
      const fields = getStepFields(stepIndex)
      if (fields.length > 0) {
        clearErrors(fields)
      }
    }

    setCurrentStep(prev)
    onStepChange?.(prev)
  }, [clearErrors, currentStep, getStepFields, onStepChange, steps.length])

  const contextValue = React.useMemo(
    () => ({
      currentStep,
      totalSteps: steps.length,
      goNext,
      goPrev,
      goToStep,
      isFirstStep: currentStep === 0,
      isLastStep: currentStep === steps.length - 1,
    }),
    [currentStep, goNext, goPrev, goToStep, steps.length]
  )

  return (
    <ApnaFormStepsContext.Provider value={contextValue}>
      <div className={cn(defaultClassNames.steps, className)}>
        <ol
          className={defaultClassNames.stepsList}
          style={
            {
              "--apna-form-step-progress": `${(currentStep / Math.max(steps.length - 1, 1)) * 100}%`,
            } as React.CSSProperties
          }
        >
          {steps.map((step, index) => (
            <li key={step.props.id} className="apna-form-step-item">
              <button
                type="button"
                className={cn(
                  "apna-form-step-indicator",
                  index === currentStep && "apna-form-step-indicator--active",
                  index < currentStep && "apna-form-step-indicator--complete"
                )}
                onClick={() => void goToStep(index)}
                aria-current={index === currentStep ? "step" : undefined}
              >
                <span className="apna-form-step-indicator__badge">
                  {index < currentStep ? "✓" : index + 1}
                </span>
                <span className="apna-form-step-indicator__label">
                  {step.props.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="apna-form-step-content">{steps[currentStep]}</div>
        {actions}
      </div>
    </ApnaFormStepsContext.Provider>
  )
}

export type ApnaFormStepProps = {
  id: string
  title: string
  fields?: FieldPath<FieldValues>[]
  children: React.ReactNode
  className?: string
}

export function ApnaFormStep({ children, className }: ApnaFormStepProps) {
  return (
    <div className={cn(defaultClassNames.step, className)}>{children}</div>
  )
}
ApnaFormStep.apnaFormMarker = ApnaFormStepMarker

export function ApnaFormStepActions({
  className,
  nextLabel = "Next",
  prevLabel = "Back",
  submitLabel = "Submit",
}: {
  className?: string
  nextLabel?: string
  prevLabel?: string
  submitLabel?: string
}) {
  const { goNext, goPrev, isFirstStep, isLastStep } = useApnaFormSteps()

  return (
    <div className={cn(defaultClassNames.stepActions, className)}>
      <button
        type="button"
        className="apna-form-step-btn apna-form-step-btn--secondary"
        onClick={goPrev}
        disabled={isFirstStep}
      >
        {prevLabel}
      </button>
      {isLastStep ? (
        <button
          type="submit"
          className="apna-form-step-btn apna-form-step-btn--primary"
        >
          {submitLabel}
        </button>
      ) : (
        <button
          type="button"
          className="apna-form-step-btn apna-form-step-btn--primary"
          onClick={() => {
            void goNext()
          }}
        >
          {nextLabel}
        </button>
      )}
    </div>
  )
}
ApnaFormStepActions.apnaFormMarker = ApnaFormStepActionsMarker

export { useApnaFormSteps }
