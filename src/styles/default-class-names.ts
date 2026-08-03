export const defaultClassNames = {
  form: "apna-form",
  item: "apna-form-item",
  label: "apna-form-label",
  control: "apna-form-control",
  message: "apna-form-message",
  description: "apna-form-description",
  status: "apna-form-status",
  statusDirty: "apna-form-status--dirty",
  steps: "apna-form-steps",
  stepsList: "apna-form-steps-list",
  step: "apna-form-step",
  stepActive: "apna-form-step--active",
  stepComplete: "apna-form-step--complete",
  stepActions: "apna-form-step-actions",
  fieldArray: "apna-form-field-array",
  builder: "apna-form-builder",
  builderGrid: "apna-form-builder-grid",
  builderField: "apna-form-builder-field",
} as const

export type ApnaFormClassNames = Partial<typeof defaultClassNames>

export function mergeClassNames(
  base: typeof defaultClassNames,
  overrides?: ApnaFormClassNames
) {
  return { ...base, ...overrides }
}
