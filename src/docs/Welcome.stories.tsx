import type { Meta, StoryObj } from '@storybook/react-vite'
import { Check, CircleCheck, Inbox, Search } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/lv1/Accordion'
import { Avatar } from '../components/lv1/Avatar'
import { Badge } from '../components/lv1/Badge'
import { Box } from '../components/lv1/Box'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '../components/lv1/Breadcrumb'
import { Button } from '../components/lv1/Button'
import { Callout } from '../components/lv1/Callout'
import { Card, CardDescription, CardHeader, CardTitle } from '../components/lv1/Card'
import { CellGroup, CellGroupItem } from '../components/lv1/CellGroup'
import { Checkbox } from '../components/lv1/Checkbox'
import { Code } from '../components/lv1/Code'
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '../components/lv1/Combobox'
import { Field } from '../components/lv1/Field'
import { FieldSet } from '../components/lv1/FieldSet'
import { Flex } from '../components/lv1/Flex'
import { Grid } from '../components/lv1/Grid'
import { Icon } from '../components/lv1/Icon'
import { Input } from '../components/lv1/Input'
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectItem,
  MultiSelectList,
  MultiSelectTrigger,
} from '../components/lv1/MultiSelect'
import { Progress } from '../components/lv1/Progress'
import { Radio, RadioGroup } from '../components/lv1/Radio'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/lv1/Select'
import { Separator } from '../components/lv1/Separator'
import { Sidebar, SidebarGroup, SidebarItem, SidebarLink } from '../components/lv1/Sidebar'
import { Skeleton } from '../components/lv1/Skeleton'
import { Spinner } from '../components/lv1/Spinner'
import { Switch } from '../components/lv1/Switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/lv1/Table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/lv1/Tabs'
import { Tag } from '../components/lv1/Tag'
import { TagsInput } from '../components/lv1/TagsInput'
import { Text } from '../components/lv1/Text'
import { Textarea } from '../components/lv1/Textarea'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../components/lv1/Tooltip'
import { AvatarGroup } from '../components/lv2/AvatarGroup'
import { DatePicker } from '../components/lv2/DatePicker'
import { EmptyState } from '../components/lv2/EmptyState'
import { PageHeader } from '../components/lv2/PageHeader'
import { SITE_URL } from './docs-ui'
import { WELCOME_DEEP_LINKS, type WelcomeDeepLink } from './Welcome.links'

const meta: Meta = {
  title: 'Welcome',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

/**
 * `viewMode` must match the target entry's type in the Storybook index:
 * `'docs'` for autodocs pages (the lv1 component catalog), `'story'` for
 * Canvas-only stories (Tokens / Theming / CSS API / Patterns). Sending a
 * story entry through `/docs/` renders "No Preview".
 */
const navigateToStory = (
  e: React.MouseEvent,
  storyPath: string,
  suffix = 'docs',
  viewMode: 'docs' | 'story' = 'docs',
) => {
  e.preventDefault()
  const targetPath = `/${viewMode}/${storyPath}--${suffix}`
  const top = window.parent !== window ? window.parent : window
  const url = new URL(top.location.href)
  url.searchParams.set('path', targetPath)
  top.location.href = url.toString()
}

/** Build the `href` + `onClick` pair for a deep-link card from a manifest entry. */
const deepLinkProps = (link: WelcomeDeepLink) => ({
  href: `/${link.viewMode}/${link.slug}--${link.suffix}`,
  onClick: (e: React.MouseEvent) => navigateToStory(e, link.slug, link.suffix, link.viewMode),
})

const ComponentCard = ({
  name,
  description,
  children,
  storyPath,
}: {
  name: string
  description: string
  children: React.ReactNode
  storyPath: string
}) => (
  <a
    href={`/docs/${storyPath}--docs`}
    onClick={(e) => navigateToStory(e, storyPath)}
    className="group block border border-border rounded-xl overflow-hidden no-underline transition-shadow duration-200 hover:shadow-md"
  >
    {/* biome-ignore lint/a11y/useKeyWithClickEvents: preview area blocks parent link navigation */}
    {/* biome-ignore lint/a11y/noStaticElementInteractions: intentional click trap to prevent card navigation */}
    <div
      className="flex items-center justify-center h-40 bg-surface"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
      }}
    >
      {children}
    </div>
    <div className="px-4 py-3 border-t border-border">
      <p className="text-sm font-semibold text-vermillion group-hover:underline">{name}</p>
      <p className="text-xs text-foreground-muted mt-0.5">{description}</p>
    </div>
  </a>
)

/**
 * Text-only link card — unlike `ComponentCard` it has no interactive preview.
 * Used by the "Engineering discipline" and "Patterns" sections — internal
 * links route through `navigateToStory`, the external `.claude/rules/` link
 * opens GitHub in a new tab.
 */
const TextLinkCard = ({
  title,
  description,
  href,
  onClick,
  external = false,
}: {
  title: string
  description: string
  href: string
  onClick?: (e: React.MouseEvent) => void
  external?: boolean
}) => (
  <a
    href={href}
    onClick={onClick}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className="group block h-full border border-border rounded-xl p-5 no-underline transition-shadow duration-200 hover:shadow-md"
  >
    <p className="text-sm font-semibold text-vermillion group-hover:underline">
      {title}
      {external && (
        <>
          <span aria-hidden className="ml-1 text-foreground-muted">
            ↗
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </p>
    <p className="text-xs text-foreground-muted mt-1.5 leading-relaxed">{description}</p>
  </a>
)

/** Preview glyphs for the Tokens cards, keyed by deep-link slug. */
const TOKEN_PREVIEWS: Record<string, React.ReactNode> = {
  'tokens-color': (
    <div className="flex gap-1">
      {['bg-solid', 'bg-foreground-muted', 'bg-vermillion', 'bg-destructive'].map((c) => (
        <div key={c} className={`w-8 h-8 rounded-lg ${c}`} />
      ))}
    </div>
  ),
  'tokens-typography': (
    <div className="flex flex-col items-center gap-1">
      <span className="text-2xl font-bold text-foreground">Aa</span>
      <span className="text-xs text-foreground-muted">Hanken Grotesk</span>
    </div>
  ),
}

/**
 * Tokens-section card — same chrome as `ComponentCard` but its preview is a
 * static glyph (no interactive click-trap) and its link routes through the
 * `WELCOME_DEEP_LINKS` manifest.
 */
const TokenCard = ({ link }: { link: WelcomeDeepLink }) => (
  <a
    {...deepLinkProps(link)}
    className="group block border border-border rounded-xl overflow-hidden no-underline transition-shadow duration-200 hover:shadow-md"
  >
    <div className="flex items-center justify-center h-40 bg-surface">
      {TOKEN_PREVIEWS[link.slug]}
    </div>
    <div className="px-4 py-3 border-t border-border">
      <p className="text-sm font-semibold text-vermillion group-hover:underline">{link.title}</p>
      <p className="text-xs text-foreground-muted mt-0.5">{link.description}</p>
    </div>
  </a>
)

const engineeringLinks = WELCOME_DEEP_LINKS.filter((l) => l.section === 'engineering')
const tokenLinks = WELCOME_DEEP_LINKS.filter((l) => l.section === 'tokens')
const patternsLinks = WELCOME_DEEP_LINKS.filter((l) => l.section === 'patterns')

export const Overview: Story = {
  name: 'Overview',
  render: () => (
    <div className="max-w-4xl mx-auto px-8 py-16">
      {/* 1. Hero */}
      <div className="mb-16">
        <h1 className="text-5xl font-bold text-foreground mb-3 tracking-tight">Schatten</h1>
        <p className="text-lg text-foreground-muted leading-relaxed">
          A design system inspired by Japanese calligraphy — ink on paper.
          <br />
          Built with React, Radix UI, and class-variance-authority — Tailwind-free on the consumer
          side.
        </p>
        <p className="text-sm text-foreground-muted leading-relaxed mt-4">
          This Storybook is the live catalog: every component, token, and theme, rendered. To learn
          how to use them, read{' '}
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-info-emphasis underline"
          >
            the Schatten site
          </a>
          .
        </p>
      </div>

      {/* 2. What & Why — the evaluator's "what is this / why does it exist" */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-foreground mb-4">What is Schatten?</h2>
        <p className="text-sm text-foreground-muted leading-relaxed">
          Schatten is a React component library built on the conventions of{' '}
          <a
            href="https://ui.shadcn.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-info-emphasis underline"
          >
            shadcn/ui
          </a>{' '}
          (Radix UI primitives + class-variance-authority + a <code>cn</code> utility), restyled
          around a Japanese visual language — <em>sumi</em> ink, <em>washi</em> paper, and a
          vermillion seal — with a runtime seasonal theme system based on the twenty-four solar
          terms (<span className="font-serif">二十四節気</span>).
        </p>
        <p className="text-sm text-foreground-muted leading-relaxed mt-3">
          It is a portfolio and learning project. As much as a set of components, it is an exhibit
          of <em>how</em> a design system is operated — the rules, the contracts, and the tests that
          keep it honest.
        </p>
      </div>

      {/* 3. Concept — the aesthetic "why", condensed */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-foreground mb-6">Concept</h2>
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">
              Schatten — the beauty in shadows
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed">
              "Schatten" is the German word for "shadow." Inspired by Jun'ichiro Tanizaki's{' '}
              <em>In Praise of Shadows</em> (<span className="font-serif">陰翳礼讃</span>), the
              system finds beauty in restraint rather than bold decoration — letting content stand
              forward through whitespace and muted tones.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">
              Ink &amp; Paper — the foundation
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed">
              The color system is built on the metaphor of <em>sumi</em> (ink) on <em>washi</em>{' '}
              (paper): the warmth of handmade paper, the depth of layered ink, and the vermillion
              seal of a calligrapher's signature. Light and dark modes are two sides of the same
              sheet.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">
              Restraint as expression
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed">
              A restrained UI is a deliberate choice to let the work speak. Minimal color, subtle
              transitions, and typographic precision create a quiet confidence.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Engineering discipline — the differentiators an evaluator can inspect */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-foreground mb-2">Engineering discipline</h2>
        <p className="text-sm text-foreground-muted leading-relaxed mb-6">
          The parts worth inspecting are less the components themselves than how they are governed.
          Five places to look:
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextLinkCard
            title="Rule-driven operation"
            description="Every architectural decision lives in a versioned contract under .claude/rules/ that both human and AI contributors follow — component API shapes, the token hierarchy, the a11y contract."
            href="https://github.com/yasmro/schatten/tree/main/.claude/rules"
            external
          />
          {engineeringLinks.map((link) => (
            <TextLinkCard
              key={link.title}
              title={link.title}
              description={link.description}
              {...deepLinkProps(link)}
            />
          ))}
        </div>
      </div>

      {/* 5. Component catalog */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">UI Components</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <ComponentCard
            name="Button"
            description="Triggers actions and events."
            storyPath="components-lv1-button"
          >
            <Button>Button</Button>
          </ComponentCard>

          <ComponentCard
            name="Badge"
            description="Displays a status or label."
            storyPath="components-lv1-badge"
          >
            <div className="flex gap-2">
              <Badge>Default</Badge>
              <Badge variant="success" appearance="subtle">
                Active
              </Badge>
              <Badge appearance="outline">Outline</Badge>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Spinner"
            description="Indicates a loading state."
            storyPath="components-lv1-spinner"
          >
            <Spinner />
          </ComponentCard>

          <ComponentCard
            name="Text"
            description="Renders styled text content."
            storyPath="components-lv1-text"
          >
            <Text variant="heading" size="lg">
              Heading
            </Text>
          </ComponentCard>

          <ComponentCard
            name="Tooltip"
            description="Displays additional info on hover."
            storyPath="components-lv1-tooltip"
          >
            <TooltipProvider>
              <Tooltip defaultOpen>
                <TooltipTrigger>
                  <Button variant="secondary">Hover me</Button>
                </TooltipTrigger>
                <TooltipContent>Helpful info</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </ComponentCard>

          <ComponentCard
            name="Toast"
            description="Transient notifications with variants."
            storyPath="components-lv1-toast"
          >
            <div className="relative flex w-44 items-start gap-2 border border-success bg-success-subtle p-3 pr-8 text-xs text-success-emphasis shadow-sm">
              <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
              <div className="flex flex-col gap-0.5">
                <div className="font-semibold leading-tight">Saved</div>
                <div className="leading-snug">Your changes have been saved.</div>
              </div>
              <span
                aria-hidden
                className="absolute top-1 right-1 inline-flex size-5 items-center justify-center"
              >
                ×
              </span>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Callout"
            description="Inline contextual notices."
            storyPath="components-lv1-callout"
          >
            <div className="w-48 scale-90">
              <Callout variant="info" title="Heads up">
                A beta feature.
              </Callout>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Avatar"
            description="User image with initials fallback."
            storyPath="components-lv1-avatar"
          >
            <div className="flex items-center gap-2">
              <Avatar fallback="YO" />
              <Avatar fallback="AB" size="sm" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="Card"
            description="Groups content on a surface."
            storyPath="components-lv1-card"
          >
            <Card className="w-44 scale-90">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Manage your alerts.</CardDescription>
              </CardHeader>
            </Card>
          </ComponentCard>

          <ComponentCard
            name="Code"
            description="Sets an inline word in a monospace face."
            storyPath="components-lv1-code"
          >
            <Text size="sm">
              <Code>ref</Code> と <Code>className</Code>
            </Text>
          </ComponentCard>

          <ComponentCard
            name="CellGroup"
            description="Cells of equal weight, divided by hairlines."
            storyPath="components-lv1-cellgroup"
          >
            <CellGroup direction="row" labelPosition="bottom" className="w-44 text-xs">
              <CellGroupItem label="Visitors" value="530" />
              <CellGroupItem label="Likes" value="159" />
            </CellGroup>
          </ComponentCard>

          <ComponentCard
            name="Icon"
            description="Lucide icons at preset sizes."
            storyPath="components-lv1-icon"
          >
            <div className="flex items-center gap-3 text-foreground">
              <Icon icon={Search} size="sm" />
              <Icon icon={Search} size="md" />
              <Icon icon={Search} size="lg" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="Sidebar"
            description="A grouped list of links for moving between pages."
            storyPath="components-lv1-sidebar"
          >
            <Sidebar aria-label="Sidebar preview" className="w-40">
              <SidebarGroup label="Settings">
                <SidebarItem>
                  <SidebarLink href="#profile" aria-current="page" label="Profile" />
                </SidebarItem>
                <SidebarItem>
                  <SidebarLink href="#billing" label="Billing" />
                </SidebarItem>
              </SidebarGroup>
            </Sidebar>
          </ComponentCard>

          <ComponentCard
            name="Separator"
            description="Divides content visually."
            storyPath="components-lv1-separator"
          >
            <div className="flex w-32 flex-col gap-2 text-xs text-foreground-muted">
              <span>Section A</span>
              <Separator />
              <span>Section B</span>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Skeleton"
            description="Loading placeholder for content."
            storyPath="components-lv1-skeleton"
          >
            <div className="flex w-40 items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Box"
            description="Container that sets padding from the spacing scale."
            storyPath="components-lv1-box"
          >
            <Box padding={3} className="border border-border text-xs text-foreground-muted">
              padding 3
            </Box>
          </ComponentCard>

          <ComponentCard
            name="Flex"
            description="Row or column with a spacing-scale gap."
            storyPath="components-lv1-flex"
          >
            <Flex gap={2} align="center" className="text-xs text-foreground-muted">
              <Icon icon={Check} size="sm" />
              <span>Saved</span>
            </Flex>
          </ComponentCard>

          <ComponentCard
            name="Grid"
            description="Equal columns, or as many as fit, with a spacing-scale gap."
            storyPath="components-lv1-grid"
          >
            <Grid columns={3} gap={2} className="w-40 text-xs text-foreground-muted">
              <span>1</span>
              <span>2</span>
              <span>3</span>
            </Grid>
          </ComponentCard>

          <ComponentCard
            name="Progress"
            description="Bar that shows how far a task has got, or that work is ongoing."
            storyPath="components-lv1-progress"
          >
            <Progress aria-label="Upload" value={60} className="w-40" />
          </ComponentCard>

          <ComponentCard
            name="Table"
            description="Presentational data table."
            storyPath="components-lv1-table"
          >
            <Table className="w-44 scale-90 text-xs">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Aoi</TableCell>
                  <TableCell>Admin</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Ren</TableCell>
                  <TableCell>Editor</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ComponentCard>

          <ComponentCard
            name="Tag"
            description="Small label for a value the user can add and remove."
            storyPath="components-lv1-tag"
          >
            <Tag onRemove={() => {}}>Apple</Tag>
          </ComponentCard>

          <ComponentCard
            name="Tabs"
            description="Switches between content panels."
            storyPath="components-lv1-tabs"
          >
            <Tabs defaultValue="account" className="w-44 scale-90">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="text-xs text-foreground-muted">
                Account settings.
              </TabsContent>
            </Tabs>
          </ComponentCard>

          <ComponentCard
            name="Breadcrumb"
            description="Shows where the current page sits."
            storyPath="components-lv1-breadcrumb"
          >
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#home">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbPage>Settings</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </ComponentCard>

          <ComponentCard
            name="Accordion"
            description="Opens and closes stacked sections."
            storyPath="components-lv1-accordion"
          >
            <Accordion type="single" collapsible defaultValue="one" className="w-44 scale-90">
              <AccordionItem value="one">
                <AccordionTrigger>Shipping</AccordionTrigger>
                <AccordionContent>Ships in two days.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="two">
                <AccordionTrigger>Returns</AccordionTrigger>
                <AccordionContent>Within 30 days.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </ComponentCard>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">Form Components</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <ComponentCard
            name="Field"
            description="Wraps inputs with label and error."
            storyPath="components-lv1-field"
          >
            <Field label="Email" description="Your email address.">
              <Input placeholder="you@example.com" className="w-40" />
            </Field>
          </ComponentCard>

          <ComponentCard
            name="FieldSet"
            description="Groups related form fields."
            storyPath="components-lv1-fieldset"
          >
            <FieldSet legend="Contact">
              <Field label="Email">
                <Input placeholder="you@example.com" className="w-40" />
              </Field>
            </FieldSet>
          </ComponentCard>

          <ComponentCard
            name="Input"
            description="Accepts user text input."
            storyPath="components-lv1-input"
          >
            <Input placeholder="Enter text..." className="w-40" />
          </ComponentCard>

          <ComponentCard
            name="Textarea"
            description="Multi-line text input."
            storyPath="components-lv1-textarea"
          >
            <Textarea placeholder="Write something..." className="w-40" rows={2} />
          </ComponentCard>

          <ComponentCard
            name="Select"
            description="Picks one option from a list."
            storyPath="components-lv1-select"
          >
            <Select defaultValue="apple">
              <SelectTrigger aria-label="Fruit" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
              </SelectContent>
            </Select>
          </ComponentCard>

          <ComponentCard
            name="Combobox"
            description="Picks one option, narrowed by a search field."
            storyPath="components-lv1-combobox"
          >
            <Combobox defaultValue="japan">
              <ComboboxTrigger aria-label="Country" className="w-40">
                <ComboboxValue placeholder="Select a country" />
              </ComboboxTrigger>
              <ComboboxContent>
                <ComboboxInput placeholder="Search country" />
                <ComboboxList>
                  <ComboboxItem value="japan">Japan</ComboboxItem>
                  <ComboboxItem value="germany">Germany</ComboboxItem>
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </ComponentCard>

          <ComponentCard
            name="MultiSelect"
            description="Picks several values from a list and shows them as tags."
            storyPath="components-lv1-multiselect"
          >
            <MultiSelect defaultValue={['apple']}>
              <MultiSelectTrigger aria-label="Fruits" className="w-40" />
              <MultiSelectContent>
                <MultiSelectList>
                  <MultiSelectItem value="apple">Apple</MultiSelectItem>
                  <MultiSelectItem value="banana">Banana</MultiSelectItem>
                </MultiSelectList>
              </MultiSelectContent>
            </MultiSelect>
          </ComponentCard>

          <ComponentCard
            name="TagsInput"
            description="Text field that turns typed words into removable tags."
            storyPath="components-lv1-tagsinput"
          >
            <TagsInput
              aria-label="Keywords"
              defaultValue={['Apple']}
              placeholder="Add"
              // The default input basis (8rem) would take a second line in a card.
              className="w-40 [&_input]:basis-0"
            />
          </ComponentCard>

          <ComponentCard
            name="Checkbox"
            description="Toggles a boolean value."
            storyPath="components-lv1-checkbox"
          >
            <div className="flex flex-col gap-2">
              <Checkbox label="Option A" defaultChecked />
              <Checkbox label="Option B" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="Radio"
            description="Selects one option from a group."
            storyPath="components-lv1-radio"
          >
            <RadioGroup defaultValue="a">
              <Radio value="a" label="Option A" />
              <Radio value="b" label="Option B" />
            </RadioGroup>
          </ComponentCard>

          <ComponentCard
            name="Switch"
            description="Toggles between on and off."
            storyPath="components-lv1-switch"
          >
            <Switch label="Enable" defaultChecked />
          </ComponentCard>

          <ComponentCard
            name="EmptyState"
            description="Shows that there is nothing here yet."
            storyPath="components-lv2-emptystate"
          >
            <div className="w-44 scale-90">
              <EmptyState size="sm" icon={Inbox} title="No messages" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="AvatarGroup"
            description="Overlapping avatars with a +N chip for the rest."
            storyPath="components-lv2-avatargroup"
          >
            <AvatarGroup
              size="sm"
              max={3}
              aria-label="Members"
              items={[
                { name: 'Yuki Ono', fallback: 'YO' },
                { name: 'Aki Baba', fallback: 'AB' },
                { name: 'Chie Kato', fallback: 'CK' },
                { name: 'Dai Endo', fallback: 'DE' },
                { name: 'Emi Fuji', fallback: 'EF' },
              ]}
            />
          </ComponentCard>

          <ComponentCard
            name="PageHeader"
            description="Title, description and actions at the top of a page."
            storyPath="components-lv2-pageheader"
          >
            <div className="w-48">
              <PageHeader
                size="sm"
                headingLevel={2}
                title="Members"
                description="Manage your team."
              />
            </div>
          </ComponentCard>

          <ComponentCard
            name="DatePicker"
            description="Date input with a calendar, single or as a range."
            storyPath="components-lv2-datepicker"
          >
            <div className="w-40">
              <DatePicker size="sm" defaultValue="2026-10-24" aria-label="Date" />
            </div>
          </ComponentCard>
        </div>
      </div>

      {/* 6. Tokens (was "Foundation" — renamed to the new IA vocabulary, #336 deferred) */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">Tokens</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {tokenLinks.map((link) => (
            <TokenCard key={link.slug} link={link} />
          ))}
        </div>
      </div>

      {/* 7. Patterns */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-2">Patterns</h2>
        <p className="text-sm text-foreground-muted leading-relaxed mb-6">
          Cross-component recipes and principles — how the primitives compose in practice.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {patternsLinks.map((link) => (
            <TextLinkCard
              key={link.title}
              title={link.title}
              description={link.description}
              {...deepLinkProps(link)}
            />
          ))}
        </div>
      </div>
    </div>
  ),
}
