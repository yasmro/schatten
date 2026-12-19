import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  type LucideIcon,
  Minus,
  Pencil,
  Plus,
  Search,
  Settings,
  Star,
  Trash2,
  TriangleAlert,
  Upload,
  User,
  X,
} from 'lucide-react'
import { Icon } from '../components/lv1/Icon/Icon'
import { Lead, Note, PageTitle, SectionTitle, SiteLink } from './docs-ui'

/*
 * Tokens/Iconography — every size and color of `Icon`, and a gallery. How to use
 * icons is on the site (`foundations/iconography/`).
 *
 * Intentionally ships WITHOUT a `*.vrt.spec.ts`. The icon visual contract
 * (sizes / colors / a representative gallery) is already pixel-locked by
 * `src/components/lv1/Icon/Icon.vrt.spec.ts`, so a docs-side VRT would only
 * re-shoot the same icons under a prose wrapper. This matches the other
 * narrative token docs that carry no VRT (Motion, ZIndex). If a future
 * section adds a visual NOT covered by the Icon component, add a spec then.
 */
const meta: Meta = {
  title: 'Tokens/Iconography',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

export const Usage: Story = {
  name: 'Usage',
  render: () => (
    <div className="mx-auto max-w-3xl px-8 py-12">
      <PageTitle>Iconography</PageTitle>
      <Lead>
        The sizes, colors and accessibility attributes of <code>Icon</code>, which draws the icons
        of <code>lucide-react</code>.
      </Lead>
      <SiteLink path="foundations/iconography/">Iconography</SiteLink>

      <SectionTitle>Size</SectionTitle>
      <Note>
        <code>sm</code> (16px) / <code>md</code> (20px, default) / <code>lg</code> (24px).
      </Note>
      <div className="flex items-end gap-6">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <div key={size} className="flex flex-col items-center gap-1">
            <Icon icon={Search} size={size} color="default" />
            <span className="font-mono text-xs text-foreground-muted">{size}</span>
          </div>
        ))}
      </div>

      <SectionTitle>Color</SectionTitle>
      <Note>
        The same names as <code>Text</code>. The default, <code>inherit</code>, takes the
        surrounding <code>currentColor</code>. The <code>inverted</code> colors are shown on a dark
        surface.
      </Note>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-4">
          {(['default', 'muted', 'subtle', 'vermillion', 'indigo'] as const).map((color) => (
            <div key={color} className="flex flex-col items-center gap-1">
              <Icon icon={Star} size="lg" color={color} />
              <span className="font-mono text-xs text-foreground-muted">{color}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {(['error', 'success', 'warning', 'info'] as const).map((color) => (
            <div key={color} className="flex flex-col items-center gap-1">
              <Icon icon={CircleAlert} size="lg" color={color} />
              <span className="font-mono text-xs text-foreground-muted">{color}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 rounded-md bg-foreground p-4">
          {(['inverted', 'inverted-muted', 'inverted-subtle'] as const).map((color) => (
            <div key={color} className="flex flex-col items-center gap-1">
              <Icon icon={Star} size="lg" color={color} />
              <span className="font-mono text-xs text-inverted-foreground-muted">{color}</span>
            </div>
          ))}
        </div>
      </div>

      <SectionTitle>Accessibility</SectionTitle>
      <Note>
        Without <code>aria-label</code> the icon is hidden from assistive technology. With it, the
        icon is an image with that name.
      </Note>
      <div className="flex flex-wrap gap-8">
        <div className="flex flex-col items-center gap-1">
          <Icon icon={Star} size="lg" color="default" />
          <span className="font-mono text-xs text-foreground-muted">decorative</span>
          <span className="text-xs text-foreground-muted">aria-hidden="true"</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Icon icon={Trash2} size="lg" color="default" aria-label="Delete" />
          <span className="font-mono text-xs text-foreground-muted">aria-label="Delete"</span>
          <span className="text-xs text-foreground-muted">role="img"</span>
        </div>
      </div>
    </div>
  ),
}

const GALLERY_ICONS: { name: string; icon: LucideIcon }[] = [
  { name: 'ArrowRight', icon: ArrowRight },
  { name: 'ArrowLeft', icon: ArrowLeft },
  { name: 'ArrowUp', icon: ArrowUp },
  { name: 'ArrowDown', icon: ArrowDown },
  { name: 'ChevronRight', icon: ChevronRight },
  { name: 'ChevronLeft', icon: ChevronLeft },
  { name: 'ChevronDown', icon: ChevronDown },
  { name: 'ChevronUp', icon: ChevronUp },
  { name: 'Check', icon: Check },
  { name: 'X', icon: X },
  { name: 'Plus', icon: Plus },
  { name: 'Minus', icon: Minus },
  { name: 'Search', icon: Search },
  { name: 'Settings', icon: Settings },
  { name: 'Trash2', icon: Trash2 },
  { name: 'Pencil', icon: Pencil },
  { name: 'Copy', icon: Copy },
  { name: 'Eye', icon: Eye },
  { name: 'EyeOff', icon: EyeOff },
  { name: 'Info', icon: Info },
  { name: 'CircleAlert', icon: CircleAlert },
  { name: 'CircleCheck', icon: CircleCheck },
  { name: 'TriangleAlert', icon: TriangleAlert },
  { name: 'Download', icon: Download },
  { name: 'Upload', icon: Upload },
  { name: 'ExternalLink', icon: ExternalLink },
  { name: 'Bell', icon: Bell },
  { name: 'Calendar', icon: Calendar },
  { name: 'User', icon: User },
  { name: 'Star', icon: Star },
]

export const Gallery: Story = {
  name: 'Gallery',
  render: () => (
    <div className="mx-auto max-w-3xl px-8 py-12">
      <PageTitle>Gallery</PageTitle>
      <Lead>
        A representative selection of <code>lucide-react</code> icons commonly used across Schatten
        components. <strong>This is documentation, not an allowlist</strong> — <code>Icon</code>{' '}
        accepts any of Lucide's 1000+ icons. Browse the full set at{' '}
        <a
          href="https://lucide.dev/icons"
          target="_blank"
          rel="noreferrer"
          className="text-info underline"
        >
          lucide.dev/icons
        </a>
        .
      </Lead>
      <div className="grid grid-cols-6 gap-6">
        {GALLERY_ICONS.map(({ name, icon }) => (
          <div key={name} className="flex flex-col items-center gap-2">
            <Icon icon={icon} size="lg" color="default" />
            <span className="font-mono text-xs text-foreground-muted">{name}</span>
          </div>
        ))}
      </div>
    </div>
  ),
}
