# Changelog

All notable changes to this project will be documented in this file.

## [0.2.0] - 2026-08-04

### Added

- `ApnaFormUpload` connected field and builder `type: "upload"` with form-level `upload`, `transformUploadResult`, and `defaultUploadProps`
- `@alsocoder/apna-upload` bundled as a core dependency (browse, drag-and-drop, progress, cancel, retry)
- Lazy-loaded upload field chunk in `ApnaFormBuilder`
- `ApnaFormBuilder` responsive 12-column CSS grid with `columns` and per-field `colSpan`
- Editor fields in builder always span full width (12 columns)
- Lazy-loaded editor and media field chunks in `ApnaFormBuilder`
- `ApnaFormMediaPicker` connected field with optional `@alsocoder/apna-media-library` peer
- `resolveFieldColSpan` helper and layout types (`ApnaFormBreakpoint`, `ApnaFormColSpan`, `ApnaFormColumns`)

### Fixed

- Smart grid layout: compact/tall/full field groups, `showWhen` hidden fields removed from grid
- Media fields use compact group (same row behavior as input/select)
- Editor empty HTML normalization prevents false dirty flash in HTML mode
- Active Visual/HTML toggle styling in editor toolbar

## [0.1.0] - 2026-08-03

### Added

- `ApnaForm` — React Hook Form wrapper with optional Zod schema validation
- `useApnaForm`, `ApnaFormField`, `ApnaFormItem`, `ApnaFormLabel`, `ApnaFormControl`, `ApnaFormMessage`
- Connected fields: `ApnaFormInput`, `ApnaFormTextarea`, `ApnaFormOtpInput`, `ApnaFormSelect`, `ApnaFormDatePicker`, `ApnaFormDateRangePicker`, `ApnaFormDateTimePicker`, `ApnaFormEditor`
- `ApnaFormFieldArray` for dynamic field lists
- `ApnaFormWatch` and `showWhen` for conditional fields
- `ApnaFormSteps` / `ApnaFormStep` / `ApnaFormStepActions` for multi-step forms
- `enableAutoSave` + `onAutoSave` for draft saving
- `ApnaFormStatus` dirty-state badge
- `ApnaFormBuilder` for JSON-driven dynamic forms
- `createZodResolver` and optional `createYupResolver`
- Bundled styles for Input, Select, DatePicker, Editor, and form layout CSS
- Vite playground with registration, conditional, multi-step, field array, auto-save, builder, and async validation demos

### Fixed

- Field adapters no longer leak `invalid` / `isValidating` to native DOM elements
- `ApnaFormStepActions` works as a child of `ApnaFormSteps` (context wraps steps + actions)
- Bundled `button-guard.css` protects Select/Editor/DatePicker icon buttons from generic global `button` styles
- Professional multi-step stepper UI (numbered badges, connectors, step panel, styled Back/Next/Submit)
- Field array row layout with add/remove button styles
- `ApnaFormBuilder` accepts optional `children` (e.g. submit button)
- `resetOnSubmit` prop clears dirty state after successful submit
- `ApnaFormStatus` supports `showSaved` for post-submit success badge
- Fix `ApnaFormWatch` / `useApnaFormWatch` returning array for single-field `names={["field"]}`
- Fix multi-step stepper connector line alignment between step badges
- Tighter validation error spacing under inputs; balanced field group gaps
- Fix multi-step fields cramped (missing `.apna-form-step` gap); reduce registration field spacing
- Fix multi-step showing future-step validation errors after first Next attempt (Zod validates full schema)
- Normalize empty editor HTML in `mapEditorFieldProps` to prevent false dirty state on mount
- `ApnaFormStatus` supports `showValidating` for async validation feedback
