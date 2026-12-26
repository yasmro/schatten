/**
 * CSS API fixture — React-side companion to `cssApiSamples.html.ts`.
 *
 * Splits the fixture in two so the Playwright `CSSApiDist.vrt.spec.ts`
 * can import the string payloads (`vanillaHtml` / `fixtureChromeCss`)
 * without dragging the React component import graph (and its
 * transitive `import './Component.css'` side-effects) through Babel,
 * which mis-parses `@layer { … }` as TypeScript decorators.
 *
 * - String payloads (`vanillaHtml`, `fixtureChromeCss`) live in
 *   [`cssApiSamples.html.ts`](./cssApiSamples.html.ts) — the SSOT.
 * - `ReactSamples` (this file) imports the lv1 React components and
 *   pairs each `data-component` section with a real React render.
 *
 * Coverage policy: every 区 A/B component — plus Tabs and Accordion (区 D
 * but inline-renderable, so they pair against their vanilla markup) — appears
 * in `<ReactSamples />` for visible parity comparison. Tooltip /
 * Select / Dialog / Toast / DropdownMenu / Popover (区 C/D per
 * .claude/rules/vrt-spec-guideline.md) are intentionally omitted from
 * the React column — they require portal mounting or an imperative API
 * that can't be shown side-by-side. Their vanilla markup still appears
 * on the vanilla side as static frames, which is what `dist/css/*`
 * subpath verification needs anyway.
 */

import { AlertCircle, Info, User } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  Badge,
  Box,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Button,
  Callout,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CellGroup,
  CellGroupItem,
  Checkbox,
  Code,
  DateCalendar,
  Field,
  FieldSet,
  Flex,
  Grid,
  Icon,
  Input,
  MultiSelect,
  MultiSelectTrigger,
  Progress,
  Radio,
  RadioGroup,
  Separator,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  SidebarLink,
  Skeleton,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  TagsInput,
  Text,
  Textarea,
} from '../../components/lv1'

// Side-effect imports for the 区 C/D components that only appear on the
// vanilla side. The React `<ReactSamples />` column omits them (they
// portal-mount), so nothing imports their `.tsx`, and a `storybook build`
// drops their `import './Component.css'` with it (`sideEffects` in
// package.json). Without the CSS their icons render at the SVG default size.
// `pnpm dev` hides a missing line, because it loads the whole lv1 barrel;
// cssApiSamples.imports.test.ts checks the list instead.
import '../../components/lv1/Combobox/Combobox.css'
import '../../components/lv1/Dialog/Dialog.css'
import '../../components/lv1/DropdownMenu/DropdownMenu.css'
import '../../components/lv1/Popover/Popover.css'
import '../../components/lv1/Select/Select.css'
import '../../components/lv1/Toast/Toast.css'
import '../../components/lv1/Tooltip/Tooltip.css'

// Neutral cells for the Box / Flex / Grid samples: a bordered surface, so the
// padding, gap and columns show up in the screenshot. Same declarations as the
// vanilla-HTML column in cssApiSamples.html.ts.
const layoutFrame = { color: 'var(--color-foreground-muted)', fontSize: '0.75rem' } as const
const layoutCell = {
  ...layoutFrame,
  padding: '0.5rem 0.75rem',
  border: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-surface)',
} as const

// Re-export the string payloads so the story has one import site.
export { fixtureChromeCss, vanillaHtml } from './cssApiSamples.html'

/**
 * React equivalents for the 14 区 A/B components (plus inline-renderable
 * Tabs) — paired by `data-component` with the matching `vanillaHtml`
 * section so the parity story can render them side-by-side and the
 * snapshot tells you immediately which component drifted.
 */
export function ReactSamples() {
  return (
    <>
      <section className="cssapi-fixture__sample" data-component="text">
        <span className="cssapi-fixture__sample-label">Text — &lt;Text&gt;</span>
        <Text variant="body" size="md">
          Body text.
        </Text>
        <Text variant="body" size="sm" color="muted">
          Muted small text.
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="icon">
        <span className="cssapi-fixture__sample-label">Icon — &lt;Icon&gt;</span>
        <div className="cssapi-fixture__sample-row">
          <Icon icon={Info} size="md" />
          <Icon icon={AlertCircle} size="md" color="error" />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="separator">
        <span className="cssapi-fixture__sample-label">Separator — &lt;Separator&gt;</span>
        <Text variant="body" size="sm" color="muted">
          Above
        </Text>
        <Separator orientation="horizontal" decorative />
        <Text variant="body" size="sm" color="muted">
          Below
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="spinner">
        <span className="cssapi-fixture__sample-label">Spinner — &lt;Spinner&gt;</span>
        <div className="cssapi-fixture__sample-row">
          <Spinner size="md" />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="button">
        <span className="cssapi-fixture__sample-label">Button — &lt;Button&gt;</span>
        <div className="cssapi-fixture__sample-row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="badge">
        <span className="cssapi-fixture__sample-label">Badge — &lt;Badge&gt;</span>
        <div className="cssapi-fixture__sample-row">
          <Badge variant="success" appearance="subtle">
            Saved
          </Badge>
          <Badge variant="error" appearance="solid">
            Failed
          </Badge>
          <Badge variant="info" appearance="outline">
            Beta
          </Badge>
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="callout">
        <span className="cssapi-fixture__sample-label">Callout — &lt;Callout&gt;</span>
        <Callout variant="info" appearance="subtle" title="Heads up">
          Subtle appearance.
        </Callout>
      </section>

      <section className="cssapi-fixture__sample" data-component="input">
        <span className="cssapi-fixture__sample-label">Input — &lt;Input&gt;</span>
        <div className="cssapi-fixture__sample-stack">
          <Input placeholder="Default" aria-label="fixture-react-input-default" />
          <Input placeholder="Error" isError aria-label="fixture-react-input-error" />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="textarea">
        <span className="cssapi-fixture__sample-label">Textarea — &lt;Textarea&gt;</span>
        <Textarea rows={2} placeholder="Default" aria-label="fixture-react-textarea-default" />
      </section>

      <section className="cssapi-fixture__sample" data-component="checkbox">
        <span className="cssapi-fixture__sample-label">Checkbox — &lt;Checkbox&gt;</span>
        <div className="cssapi-fixture__sample-row">
          <Checkbox label="Unchecked" defaultChecked={false} />
          <Checkbox label="Checked" defaultChecked />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="switch">
        <span className="cssapi-fixture__sample-label">Switch — &lt;Switch&gt;</span>
        <div className="cssapi-fixture__sample-row">
          <Switch label="Off" defaultChecked={false} />
          <Switch label="On" defaultChecked />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="radio">
        <span className="cssapi-fixture__sample-label">Radio — &lt;Radio&gt;</span>
        <RadioGroup defaultValue="b" name="fixture-react-radio">
          <Radio value="a" label="Option A" />
          <Radio value="b" label="Option B" />
        </RadioGroup>
      </section>

      <section className="cssapi-fixture__sample" data-component="field">
        <span className="cssapi-fixture__sample-label">Field — &lt;Field&gt;</span>
        <Field label="Name" required isError error="Name is required">
          <Input />
        </Field>
        <Field label="Phone" optionalLabel="Optional">
          <Input type="tel" />
        </Field>
        <Field label="Email" required requiredLabel="Required">
          <Input type="email" />
        </Field>
      </section>

      <section className="cssapi-fixture__sample" data-component="fieldset">
        <span className="cssapi-fixture__sample-label">FieldSet — &lt;FieldSet&gt;</span>
        <FieldSet legend="Personal Info">
          <Field label="First name">
            <Input />
          </Field>
        </FieldSet>
      </section>

      {/* 区 C/D — vanilla side renders a static `.st-*` shape; React
       * side intentionally shows a "no comparable React render"
       * placeholder, because Tooltip / Select / Dialog (portal) and
       * Toast (imperative) can't render in-place alongside vanilla
       * markup. The CSS contract for these is verified by the
       * vanilla column + per-component VRT specs. */}
      <section className="cssapi-fixture__sample" data-component="tooltip">
        <span className="cssapi-fixture__sample-label">Tooltip — portal-mounted (omitted)</span>
        <Text variant="body" size="sm" color="muted">
          No comparable React render — Tooltip portals to body. The vanilla column shows the static
          .st-tooltip__content shape.
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="select">
        <span className="cssapi-fixture__sample-label">Select — portal-mounted (omitted)</span>
        <Text variant="body" size="sm" color="muted">
          No comparable React render — Select dropdown portals to body. The vanilla column shows the
          closed trigger only.
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="code">
        <span className="cssapi-fixture__sample-label">Code — .st-code</span>
        <Text>
          <Code>Provider</Code> で、<Code>data-theme</Code> を切り替える。
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="combobox">
        <span className="cssapi-fixture__sample-label">Combobox — portal-mounted (omitted)</span>
        <Text variant="body" size="sm" color="muted">
          No comparable React render — the Combobox panel portals to body. The vanilla column shows
          the panel statically.
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="toast">
        <span className="cssapi-fixture__sample-label">Toast — imperative API (omitted)</span>
        <Text variant="body" size="sm" color="muted">
          No comparable React render — Toast is fired imperatively via `toast()`. The vanilla column
          shows the static .st-toast frame.
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="dialog">
        <span className="cssapi-fixture__sample-label">Dialog — portal-mounted (omitted)</span>
        <Text variant="body" size="sm" color="muted">
          No comparable React render — Dialog portals to body. The vanilla column shows a scoped
          static overlay + content.
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="dropdownmenu">
        <span className="cssapi-fixture__sample-label">
          DropdownMenu — portal-mounted (omitted)
        </span>
        <Text variant="body" size="sm" color="muted">
          No comparable React render — DropdownMenu portals to body and is JS-driven. The vanilla
          column shows the static .st-dropdown-menu__content shape.
        </Text>
      </section>

      <section className="cssapi-fixture__sample" data-component="popover">
        <span className="cssapi-fixture__sample-label">Popover — portal-mounted (omitted)</span>
        <Text variant="body" size="sm" color="muted">
          No comparable React render — Popover portals to body and is JS-driven. The vanilla column
          shows the static .st-popover__content shape.
        </Text>
      </section>

      {/* Tabs is 区 D (JS-driven) but renders inline — unlike the portal /
          imperative 区 C/D components above, it has a real React render to pair
          against the vanilla static markup. */}
      <section className="cssapi-fixture__sample" data-component="tabs">
        <span className="cssapi-fixture__sample-label">Tabs — .st-tabs__* (inline, JS-driven)</span>
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account" icon={User}>
              Account
            </TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team" disabled>
              Team
            </TabsTrigger>
          </TabsList>
          <TabsContent value="account">Manage your account details and email.</TabsContent>
          <TabsContent value="password">Change your password here.</TabsContent>
          <TabsContent value="team">Invite and manage team members.</TabsContent>
        </Tabs>
      </section>

      <section className="cssapi-fixture__sample" data-component="breadcrumb">
        <span className="cssapi-fixture__sample-label">Breadcrumb — &lt;Breadcrumb&gt;</span>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#home">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      {/* Accordion is 区 D (JS-driven) but renders inline, like Tabs, so it
          pairs against the vanilla static markup. */}
      <section className="cssapi-fixture__sample" data-component="accordion">
        <span className="cssapi-fixture__sample-label">
          Accordion — .st-accordion__* (inline, JS-driven)
        </span>
        <Accordion type="single" collapsible defaultValue="shipping">
          <AccordionItem value="shipping">
            <AccordionTrigger>How long does shipping take?</AccordionTrigger>
            <AccordionContent>Orders ship within two business days.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>Can I return an item?</AccordionTrigger>
            <AccordionContent>You can return any unused item within 30 days.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="support" disabled>
            <AccordionTrigger>How do I contact support?</AccordionTrigger>
            <AccordionContent>Write to us from the Help page.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Skeleton — decorative, className-driven. The vanilla column pairs via
          inline style since the dist CSS path ships no Tailwind size utilities. */}
      <section className="cssapi-fixture__sample" data-component="skeleton">
        <span className="cssapi-fixture__sample-label">Skeleton — .st-skeleton</span>
        <div className="cssapi-fixture__sample-row">
          <Skeleton style={{ height: '1rem', width: '12rem' }} />
          <Skeleton style={{ height: '3rem', width: '3rem', borderRadius: '9999px' }} />
        </div>
      </section>

      {/* Card — static surface, fully vanilla-able (区分 A). Inline width keeps
          the sample compact and matches the vanilla column (no Tailwind in the
          dist CSS path). */}
      <section className="cssapi-fixture__sample" data-component="card">
        <span className="cssapi-fixture__sample-label">Card — .st-card</span>
        <Card style={{ width: '16rem' }}>
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>A short supporting description.</CardDescription>
          </CardHeader>
          <CardContent>Main content goes here.</CardContent>
          <CardFooter>Footer</CardFooter>
        </Card>
      </section>

      <section className="cssapi-fixture__sample" data-component="cellgroup">
        <span className="cssapi-fixture__sample-label">CellGroup — .st-cell-group</span>
        <CellGroup direction="row" as="dl" style={{ width: '24rem' }}>
          <CellGroupItem
            label="Applications"
            value="12"
            badge={
              <Badge variant="success" size="sm">
                Up
              </Badge>
            }
          />
          <CellGroupItem label="Offers" value="1" />
        </CellGroup>
        <CellGroup style={{ width: '24rem', marginTop: '1rem' }}>
          <CellGroupItem>Free content</CellGroupItem>
          <CellGroupItem>More free content</CellGroupItem>
        </CellGroup>
      </section>

      <section className="cssapi-fixture__sample" data-component="box">
        <span className="cssapi-fixture__sample-label">Box — .st-box</span>
        <Box
          padding={4}
          paddingY={2}
          style={{ ...layoutFrame, border: '1px solid var(--color-border)', width: '16rem' }}
        >
          Padded 16px, 8px top and bottom
        </Box>
      </section>

      <section className="cssapi-fixture__sample" data-component="flex">
        <span className="cssapi-fixture__sample-label">Flex — .st-flex</span>
        <Flex gap={4} align="center" justify="between" style={{ width: '24rem' }}>
          <div style={layoutCell}>One</div>
          <div style={{ ...layoutCell, paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>Two</div>
          <div style={layoutCell}>Three</div>
        </Flex>
        <Flex direction="column" gap={2} style={{ width: '8rem', marginTop: '1rem' }}>
          <div style={layoutCell}>Stacked 1</div>
          <div style={layoutCell}>Stacked 2</div>
        </Flex>
      </section>

      <section className="cssapi-fixture__sample" data-component="grid">
        <span className="cssapi-fixture__sample-label">Grid — .st-grid</span>
        <Grid columns={3} gap={2} style={{ width: '24rem' }}>
          {['1', '2', '3', '4', '5', '6'].map((n) => (
            <div key={n} style={layoutCell}>
              {n}
            </div>
          ))}
        </Grid>
        <Grid autoFit="sm" gap={4} style={{ width: '30rem', marginTop: '1rem' }}>
          {['Fit 1', 'Fit 2', 'Fit 3'].map((n) => (
            <div key={n} style={layoutCell}>
              {n}
            </div>
          ))}
        </Grid>
      </section>

      <section className="cssapi-fixture__sample" data-component="progress">
        <span className="cssapi-fixture__sample-label">Progress — .st-progress</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '20rem' }}>
          <Progress size="sm" value={25} aria-label="Small, 25%" />
          <Progress size="md" value={60} aria-label="Medium, 60%" />
          <Progress size="lg" value={100} aria-label="Large, 100%" />
          <Progress size="md" aria-label="Indeterminate" />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="tag">
        <span className="cssapi-fixture__sample-label">Tag — .st-tag</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Tag size="sm">sm</Tag>
            <Tag size="md">md</Tag>
            <Tag size="lg">lg</Tag>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Tag onRemove={() => {}}>Apple</Tag>
            <Tag disabled onRemove={() => {}}>
              Pear
            </Tag>
          </div>
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="tagsinput">
        <span className="cssapi-fixture__sample-label">
          TagsInput — .st-tags-input (static markup; adding and removing tags need JS)
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '22rem' }}>
          <TagsInput
            aria-label="Keywords"
            placeholder="Add a keyword"
            defaultValue={['design', 'a11y']}
          />
          <TagsInput aria-label="Error" placeholder="Error" isError />
          <TagsInput aria-label="Disabled" disabled defaultValue={['pear']} />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="multiselect">
        <span className="cssapi-fixture__sample-label">
          MultiSelect — .st-multi-select__* (static markup; the panel and selecting need JS)
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '22rem' }}>
          <MultiSelect defaultValue={['apple', 'cherry']}>
            <MultiSelectTrigger aria-label="Fruits" clearable />
          </MultiSelect>
          <MultiSelect>
            <MultiSelectTrigger aria-label="Error" placeholder="Error" isError />
          </MultiSelect>
          <MultiSelect defaultValue={['pear']} disabled>
            <MultiSelectTrigger aria-label="Disabled" />
          </MultiSelect>
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="datecalendar">
        <span className="cssapi-fixture__sample-label">
          DateCalendar — .st-date-calendar (static markup; navigation and selection need JS)
        </span>
        <DateCalendar aria-label="Date" today="2026-10-24" defaultValue="2026-10-20" />
      </section>

      <section className="cssapi-fixture__sample" data-component="avatar">
        <span className="cssapi-fixture__sample-label">Avatar — .st-avatar</span>
        <div className="cssapi-fixture__sample-row">
          <Avatar fallback="JD" size="sm" />
          <Avatar fallback="AB" size="md" />
          <Avatar fallback="CD" size="lg" />
        </div>
        <div className="cssapi-fixture__sample-row">
          <Avatar fallback="JD" size="md" status="online" statusLabel="Online" />
          <Avatar fallback="JD" size="md" status="away" statusLabel="Away" />
          <Avatar fallback="JD" size="md" status="busy" statusLabel="Busy" />
          <Avatar fallback="JD" size="md" status="offline" statusLabel="Offline" />
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="table">
        <span className="cssapi-fixture__sample-label">Table — .st-table</span>
        <div style={{ width: '18rem' }}>
          <Table striped bordered>
            <TableCaption>Team members</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead align="end">Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Taro Tanaka</TableCell>
                <TableCell align="end">Admin</TableCell>
              </TableRow>
              <TableRow selected>
                <TableCell>Hanako Sato</TableCell>
                <TableCell align="end">Editor</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="cssapi-fixture__sample" data-component="sidebar">
        <span className="cssapi-fixture__sample-label">Sidebar — .st-sidebar</span>
        <Sidebar aria-label="Account" style={{ width: '14rem' }}>
          <SidebarGroup label="Settings">
            <SidebarItem>
              <SidebarLink href="#profile" aria-current="page" label="Profile" />
            </SidebarItem>
            <SidebarItem>
              <SidebarLink href="#billing" label="Billing" notificationCount={12} />
            </SidebarItem>
            <SidebarItem>
              <SidebarLink href="#inbox" label="Inbox" hasDot dotLabel="Unread messages" />
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      </section>
    </>
  )
}
