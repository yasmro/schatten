import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fragment, useEffect, useRef } from 'react'
import { Button } from '../Button'
import { dismissAll, type ToastHandle, toast } from './Toast'
import { Toaster } from './Toaster'

/**
 * Toast displays transient, non-blocking notifications.
 *
 * ## Setup
 * Mount a single `<Toaster />` at the root of your app:
 *
 * ```tsx
 * <App>
 *   <Routes ... />
 *   <Toaster position="bottom-center" />
 * </App>
 * ```
 *
 * ## Triggering
 * Call `toast()` from anywhere — it does not need to be a React render context:
 *
 * ```tsx
 * import { toast } from '@yasmro/schatten/components/lv1'
 *
 * toast({
 *   title: 'Saved',
 *   description: 'Your changes have been saved.',
 *   variant: 'success',
 *   action: { label: 'Undo', onClick: () => undo() },
 * })
 * ```
 *
 * Use `dismiss(id)` and `dismissAll()` for programmatic control.
 *
 * ## Loading & promise
 * `toast.loading()` shows a spinner toast that does not auto-dismiss; resolve
 * it via the returned handle. `toast.promise()` drives a toast from a promise
 * (loading → success / error) and returns Sonner's handle whose `.unwrap()`
 * yields the original promise for side effects (e.g. navigation) after success.
 *
 * ## Action button
 * The `action` prop accepts a simple `{ label, onClick }` shape. The button
 * is rendered as `<Button variant="tertiary" size="sm">` automatically — you
 * do not need to wrap it yourself. If you need a fundamentally different
 * action UI, extend this story and open a discussion.
 *
 * Internally the Toast is rendered by [Sonner](https://sonner.emilkowal.ski/)
 * with `unstyled` + the `.st-toast*` class API; Sonner owns stacking, swipe,
 * enter/exit animation, and the promise/loading lifecycle.
 */

const ONE_HOUR = 60 * 60 * 1000

const meta: Meta<typeof Toaster> = {
  title: 'Components/lv1/Toast',
  component: Toaster,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    position: {
      description: 'Where the toast viewport sits on screen.',
      control: 'select',
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
      table: {
        type: {
          summary:
            '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"',
        },
        defaultValue: { summary: 'bottom-center' },
      },
    },
    duration: {
      description: 'Default auto-dismiss duration in ms. Per-toast duration overrides this.',
      control: 'number',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '5000' },
      },
    },
    showTimer: {
      description: 'Show the remaining time until auto-dismiss as a bar on each toast.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Toaster>

const VARIANTS = ['neutral', 'success', 'error', 'warning', 'info'] as const
const APPEARANCES = ['subtle', 'solid'] as const

const sampleByVariant: Record<(typeof VARIANTS)[number], { title: string; description: string }> = {
  neutral: { title: 'Heads up', description: 'A neutral notification.' },
  success: { title: 'Saved', description: 'Your changes have been saved.' },
  error: { title: 'Error', description: 'Could not save your changes.' },
  warning: { title: 'Warning', description: 'Disk space is running low.' },
  info: { title: 'Update available', description: 'A new version is ready to install.' },
}

const Playground = (
  args: Pick<Parameters<typeof Toaster>[0], 'position' | 'duration' | 'showTimer'>,
) => (
  <div className="min-h-screen p-8 flex flex-col gap-6 items-start">
    <div>
      <h2 className="text-base font-semibold mb-1">Toast Playground</h2>
      <p className="text-sm text-foreground-muted">
        Use the matrix below to fire any variant × appearance combination, and the second row to try
        toasts with an action. Switch the position and duration via Controls. The{' '}
        <code>{'<Toaster />'}</code> is mounted at the bottom of this story.
      </p>
    </div>

    <div>
      <h3 className="text-sm font-semibold mb-2">Variant × Appearance</h3>
      <div className="grid grid-cols-[auto_repeat(2,minmax(0,1fr))] gap-2 items-center">
        <span className="text-xs font-mono text-foreground-muted" />
        {APPEARANCES.map((t) => (
          <span key={t} className="text-xs font-mono text-foreground-muted text-center">
            {t}
          </span>
        ))}
        {VARIANTS.map((variant) => (
          <Fragment key={variant}>
            <span className="text-xs font-mono text-foreground-muted">{variant}</span>
            {APPEARANCES.map((appearance) => (
              <Button
                key={`${variant}-${appearance}`}
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast({
                    ...sampleByVariant[variant],
                    variant,
                    appearance,
                  })
                }
              >
                Fire
              </Button>
            ))}
          </Fragment>
        ))}
      </div>
    </div>

    <div>
      <h3 className="text-sm font-semibold mb-2">With Action (auto-dismisses on click)</h3>
      <div className="grid grid-cols-[auto_repeat(2,minmax(0,1fr))] gap-2 items-center">
        <span className="text-xs font-mono text-foreground-muted" />
        {APPEARANCES.map((t) => (
          <span key={t} className="text-xs font-mono text-foreground-muted text-center">
            {t}
          </span>
        ))}
        {VARIANTS.map((variant) => (
          <Fragment key={`action-${variant}`}>
            <span className="text-xs font-mono text-foreground-muted">{variant}</span>
            {APPEARANCES.map((appearance) => (
              <Button
                key={`action-${variant}-${appearance}`}
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast({
                    ...sampleByVariant[variant],
                    variant,
                    appearance,
                    action: {
                      label: 'Undo',
                      onClick: () => {
                        // user-supplied callback
                      },
                    },
                  })
                }
              >
                Fire + action
              </Button>
            ))}
          </Fragment>
        ))}
      </div>
    </div>

    <div>
      <h3 className="text-sm font-semibold mb-2">Other</h3>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => toast({ title: 'Title only', variant: 'success' })}
        >
          Title only
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            toast({
              title: 'Long content example',
              description:
                'This toast has a longer description to verify how the layout handles wrapping text alongside the floating top-right button.',
              variant: 'warning',
            })
          }
        >
          Long content
        </Button>
      </div>
    </div>

    <Toaster position={args.position} duration={args.duration} showTimer={args.showTimer} />
  </div>
)

export const PlaygroundStory: Story = {
  name: 'Playground',
  args: {
    position: 'bottom-center',
  },
  parameters: {
    docs: {
      source: {
        // The story renders a demo page (a button matrix), so the generated
        // snippet would show the demo helper, not how to use Toast.
        language: 'tsx',
        code: `<Button onClick={() => toast({ variant: 'success', appearance: 'subtle', title: 'Saved', description: 'Your changes have been saved.' })}>
  Fire
</Button>

<Toaster position="bottom-center" />`,
      },
    },
  },
  render: (args) => (
    <Playground position={args.position} duration={args.duration} showTimer={args.showTimer} />
  ),
}

const AutoFireDemo = ({
  inputs,
  position,
}: {
  inputs: Parameters<typeof toast>[0][]
  position?: Parameters<typeof Toaster>[0]['position']
}) => {
  useEffect(() => {
    dismissAll()
    for (const input of inputs) {
      toast({ duration: ONE_HOUR, ...input })
    }
    return () => {
      dismissAll()
    }
  }, [inputs])
  return (
    <div className="min-h-screen">
      {/* expand + visibleToasts so every fired toast is shown (Sonner collapses
          to 3 by default) — these stories are static visual catalogs. */}
      <Toaster position={position ?? 'bottom-center'} expand visibleToasts={10} />
    </div>
  )
}

export const SubtleTreatments: Story = {
  name: 'Subtle Treatments',
  render: () => (
    <AutoFireDemo
      inputs={[
        {
          variant: 'neutral',
          appearance: 'subtle',
          title: 'Neutral',
          description: 'A baseline notification.',
        },
        {
          variant: 'success',
          appearance: 'subtle',
          title: 'Success',
          description: 'Your changes have been saved.',
        },
        {
          variant: 'error',
          appearance: 'subtle',
          title: 'Error',
          description: 'Could not save your changes.',
        },
        {
          variant: 'warning',
          appearance: 'subtle',
          title: 'Warning',
          description: 'Disk space is running low.',
        },
        {
          variant: 'info',
          appearance: 'subtle',
          title: 'Info',
          description: 'A new version is available.',
        },
      ]}
    />
  ),
}

export const SolidTreatments: Story = {
  name: 'Solid Treatments',
  parameters: {
    // Solid Toasts are light-on-saturated fill — the intentional AA solid exception (icon + title carry the meaning). Mirrors Toast.vrt.spec.ts. #344 / #346.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  render: () => (
    <AutoFireDemo
      inputs={[
        {
          variant: 'neutral',
          appearance: 'solid',
          title: 'Neutral',
          description: 'A muted-but-emphatic notification.',
        },
        {
          variant: 'success',
          appearance: 'solid',
          title: 'Success',
          description: 'Your changes have been saved.',
        },
        {
          variant: 'error',
          appearance: 'solid',
          title: 'Error',
          description: 'Could not save your changes.',
        },
        {
          variant: 'warning',
          appearance: 'solid',
          title: 'Warning',
          description: 'Disk space is running low.',
        },
        {
          variant: 'info',
          appearance: 'solid',
          title: 'Info',
          description: 'A new version is available.',
        },
      ]}
    />
  ),
}

export const WithAction: Story = {
  name: 'With Action',
  render: () => (
    <AutoFireDemo
      inputs={[
        {
          variant: 'success',
          title: 'Saved',
          description: 'Your changes have been saved.',
          action: { label: 'Undo', onClick: () => {} },
        },
        {
          variant: 'info',
          title: 'Update available',
          description: 'A new version is ready to install.',
          action: { label: 'Reload', onClick: () => {} },
        },
      ]}
    />
  ),
}

export const TitleOnly: Story = {
  name: 'Title Only',
  render: () => (
    <AutoFireDemo
      inputs={[
        { variant: 'success', title: 'Saved' },
        { variant: 'error', title: 'Could not connect' },
      ]}
    />
  ),
}

export const LongContent: Story = {
  name: 'Long Content',
  render: () => (
    <AutoFireDemo
      inputs={[
        {
          variant: 'warning',
          title: 'Heads up: long-running operation completed with warnings',
          description:
            'Three records were skipped because they did not match the expected schema. You can retry the import after correcting the source file, or proceed with the partial data that has already been saved.',
          action: { label: 'View details', onClick: () => {} },
        },
      ]}
    />
  ),
}

/**
 * Pins the regression guard for the trailing action button's `flex-shrink: 0`
 * (Toast.css `.st-toast > .st-btn`). Without it, a multi-word action label
 * would compress to `min-content` at narrow viewport widths because the
 * content column claims `flex: 1`. Use this story for manual visual checks
 * when touching Toast layout; the matching VRT capture is intentionally
 * omitted to avoid baseline churn on a doc-only fixture.
 */
export const LongActionLabel: Story = {
  name: 'Long Action Label',
  parameters: {
    // The second toast is solid — the intentional AA solid exception (icon + title carry the meaning). Mirrors Toast.vrt.spec.ts. #344 / #346.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  render: () => (
    <AutoFireDemo
      inputs={[
        {
          variant: 'info',
          title: 'New version ready',
          description: 'A fresh build of the app is available.',
          action: { label: 'View details and full report', onClick: () => {} },
        },
        {
          variant: 'success',
          appearance: 'solid',
          title: 'Saved across all devices',
          action: { label: 'View details and full report', onClick: () => {} },
        },
      ]}
    />
  ),
}

/**
 * Loading toasts (`toast.loading()`) show a spinner instead of the variant
 * icon, have no close button, and do not auto-dismiss — resolve them via the
 * returned handle. A `title` is required for screen-reader announcement.
 */
const LoadingDemo = () => {
  useEffect(() => {
    dismissAll()
    toast.loading({ title: 'Saving…', description: 'Uploading your changes.' })
    toast.loading({ title: 'Connecting…', appearance: 'solid' })
    return () => {
      dismissAll()
    }
  }, [])
  return (
    <div className="min-h-screen">
      <Toaster position="bottom-center" expand visibleToasts={10} />
    </div>
  )
}

export const Loading: Story = {
  name: 'Loading',
  render: () => <LoadingDemo />,
}

/**
 * `toast.promise()` drives a toast from a promise. The button below fires a
 * promise that resolves after ~1.5s, transitioning loading → success.
 * Interactive — not captured by VRT.
 */
export const PromiseDemo: Story = {
  name: 'Promise',
  render: () => (
    <div className="min-h-screen p-8 flex flex-col gap-4 items-start">
      <p className="text-sm text-foreground-muted">
        Click to fire a promise toast (loading → success). Reject variant transitions to error.
      </p>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            toast.promise(new globalThis.Promise((resolve) => setTimeout(resolve, 1500)), {
              loading: 'Saving…',
              success: { title: 'Saved', variant: 'success' },
              error: { title: 'Save failed', variant: 'error' },
            })
          }
        >
          Resolve
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            toast.promise(
              new globalThis.Promise((_, reject) =>
                setTimeout(() => reject(new Error('nope')), 1500),
              ),
              {
                loading: 'Saving…',
                success: 'Saved',
                error: (err) => ({
                  title: 'Save failed',
                  description: String(err),
                  variant: 'error',
                }),
              },
            )
          }
        >
          Reject
        </Button>
      </div>
      <Toaster position="bottom-center" expand visibleToasts={10} />
    </div>
  ),
}

const RemainingTimeDemo = ({ showTimer }: Pick<Parameters<typeof Toaster>[0], 'showTimer'>) => {
  const handle = useRef<ToastHandle | null>(null)
  const fire = (input: Parameters<typeof toast>[0]) => {
    dismissAll()
    handle.current = toast(input)
  }
  return (
    <div className="min-h-screen p-8 flex flex-col gap-6 items-start">
      <div className="max-w-xl">
        <h2 className="text-base font-semibold mb-1">Remaining time until auto-dismiss</h2>
        <p className="text-sm text-foreground-muted">
          The bar on the bottom edge runs out as the toast approaches auto-dismiss. It stops while
          you hover the toast, focus it (Tab), drag it, or switch to another browser tab. With
          “reduce motion” turned on in the OS, it shrinks in four steps. Toggle{' '}
          <code>showTimer</code> in Controls to hide it.
        </p>
      </div>
      {APPEARANCES.map((appearance) => (
        <div key={appearance}>
          <h3 className="text-sm font-semibold mb-2">{appearance}, 8 seconds</h3>
          <div className="flex flex-wrap gap-2">
            {VARIANTS.map((variant) => (
              <Button
                key={variant}
                variant="secondary"
                size="sm"
                onClick={() =>
                  fire({ ...sampleByVariant[variant], variant, appearance, duration: 8000 })
                }
              >
                {variant}
              </Button>
            ))}
          </div>
        </div>
      ))}
      <div>
        <h3 className="text-sm font-semibold mb-2">Other cases</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => fire({ title: 'Saved', variant: 'success', duration: 3000 })}
          >
            Short (3 seconds)
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handle.current?.update({ title: 'Timer restarted', duration: 8000 })}
          >
            update() the last toast
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              fire({
                title: 'Stays until closed',
                description: 'duration is Infinity, so there is no bar.',
                duration: Number.POSITIVE_INFINITY,
              })
            }
          >
            No auto-dismiss
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              toast.promise(new globalThis.Promise((resolve) => setTimeout(resolve, 2500)), {
                loading: 'Saving…',
                success: { title: 'Saved', variant: 'success', duration: 6000 },
                error: 'Save failed',
              })
            }
          >
            Loading, then success
          </Button>
        </div>
      </div>
      <Toaster position="bottom-center" showTimer={showTimer} />
    </div>
  )
}

/**
 * A toast that auto-dismisses shows its remaining time as a bar on its bottom
 * edge. Fire one and try to pause it: hover, keyboard focus, a drag, or a tab
 * switch. Turn the bar off with `<Toaster showTimer={false}>`.
 */
export const RemainingTime: Story = {
  name: 'Remaining Time',
  args: {
    showTimer: true,
  },
  render: (args) => <RemainingTimeDemo showTimer={args.showTimer} />,
}
