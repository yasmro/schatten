import type { SliderValueChangeDetails } from '@ui-sdk/react/slider'
import {
  SliderControl,
  SliderIndicator,
  Slider as SliderRoot,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@ui-sdk/react/slider'
import { type ReactNode, useId } from 'react'
import { useFieldContext } from '../../contexts/field'
import { mergeIds } from '../../lib/merge-ids'
import { cn } from '../../lib/utils'
import './Slider.css'

/*
 * EXPLORATION — not shipped. Built on `@ui-sdk/react/slider` (devDependency).
 * Lives under `src/docs/` so `runtime-dependencies.test.ts` (which skips
 * `/docs/`) does not treat the `@ui-sdk/*` import as shipped code, and is not
 * reachable from any tsup entry or from `src/styles/entry.css`.
 */

type Size = 'sm' | 'md' | 'lg'

interface SliderBaseProps {
  /** Size of the track and thumbs. @default 'md' */
  size?: Size
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical'
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  readOnly?: boolean
  /** Error state; sets `aria-invalid` on each thumb input. */
  isError?: boolean
  /** Visible label. Without it, pass `aria-label` or sit inside a `<Field label>`. */
  label?: ReactNode
  /** Hide the formatted value next to the label. @default false */
  hideValue?: boolean
  /** `Intl.NumberFormat` options or a formatter. */
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  name?: string
  className?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
}

export interface SingleSliderProps extends SliderBaseProps {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number, details: SliderValueChangeDetails) => void
  /** Accessible name of the thumb (a single slider has only one). */
  thumbLabel?: never
}

export interface RangeSliderProps extends SliderBaseProps {
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number], details: SliderValueChangeDetails) => void
  /** Accessible names of the two thumbs. @default ['Minimum', 'Maximum'] */
  thumbLabel?: [string, string]
}

export type SliderProps = SingleSliderProps | RangeSliderProps

export function Slider(props: SliderProps) {
  const {
    size = 'md',
    orientation = 'horizontal',
    min,
    max,
    step,
    disabled: disabledProp,
    readOnly,
    isError: isErrorProp = false,
    label,
    hideValue = false,
    format,
    name,
    className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledByProp,
    'aria-describedby': ariaDescribedByProp,
    value,
    defaultValue,
    onValueChange,
    thumbLabel,
  } = props
  const field = useFieldContext()
  const ownLabelId = useId()

  // Same combination rule as every form lv1: the Field adds to the control.
  const isError = field?.isError || isErrorProp
  const disabled = field?.disabled || disabledProp
  const describedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
  const range = Array.isArray(value ?? defaultValue)
  const initial = value ?? defaultValue ?? (range ? [0, 100] : 0)
  const thumbs = Array.isArray(initial) ? initial.length : 1

  // Naming: explicit name > own label > Field label (labelId).
  const labelId = label ? ownLabelId : field?.labelId
  const groupLabelledBy = ariaLabelledByProp ?? (ariaLabel ? undefined : labelId)
  const names = Array.isArray(thumbLabel) ? thumbLabel : ['Minimum', 'Maximum']

  return (
    <SliderRoot
      // The slider is generic over number | number[]; the union above keeps
      // callers type-safe, the cast is only at this boundary.
      {...({ value, defaultValue, onValueChange } as object)}
      min={min}
      max={max}
      step={step}
      orientation={orientation}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      format={format}
      aria-label={ariaLabel}
      aria-labelledby={groupLabelledBy}
      className={cn('st-slider', `st-slider--${size}`, className)}
    >
      {(label || !hideValue) && (
        <div className="st-slider__header">
          {label && (
            <span id={ownLabelId} className="st-slider__label">
              {label}
            </span>
          )}
          {!hideValue && <SliderValue className="st-slider__value" />}
        </div>
      )}
      <SliderControl className="st-slider__control">
        <SliderTrack className="st-slider__track">
          <SliderIndicator className="st-slider__indicator" />
          {Array.from({ length: thumbs }, (_, index) => (
            <SliderThumb
              // biome-ignore lint/suspicious/noArrayIndexKey: thumbs are positional; `index` is the identity ui-sdk uses
              key={index}
              index={index}
              className="st-slider__thumb"
              aria-label={thumbs > 1 ? names[index] : (ariaLabel ?? undefined)}
              aria-labelledby={thumbs > 1 ? undefined : (groupLabelledBy ?? undefined)}
              aria-describedby={describedBy}
              // `aria-invalid` is not allowed on the slider's `div`s; the
              // schatten state hook is carried as a data attribute instead.
              data-invalid={isError || undefined}
            />
          ))}
        </SliderTrack>
      </SliderControl>
    </SliderRoot>
  )
}
