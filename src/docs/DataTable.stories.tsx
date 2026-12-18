import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createColumnHelper,
  createSortedRowModel,
  flexRender,
  rowSortingFeature,
  type SortingState,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { Button } from '../components/lv1/Button/Button'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/lv1/Table/Table'
import { Lead, Note, PageTitle, SectionTitle, SiteLink } from './docs-ui'

/*
 * Patterns/Data Table — the canonical answer to "lv1 Table has no sort, so how
 * do I add it?". Table is presentational-only by design (#152): it ships the
 * chrome (`.st-table*`, density, zebra / border / hover) and holds NO sort /
 * filter / pagination logic. This page demonstrates the intended seam — compose
 * a headless logic layer (TanStack Table v9) on top, keep the look on Schatten's
 * side — exactly like shadcn/ui's "Data Table" doc. The how-to, with filtering and
 * pagination, is on the site (`guides/data-table/`).
 *
 * Schatten does NOT bundle TanStack: `@tanstack/react-table` is a devDependency
 * here (imported only so this page can render a live demo), never a prod / peer
 * dependency. Consumers install whichever headless lib they prefer.
 *
 * Prose is rendered INLINE in each story (the `Patterns/*` convention), NOT via
 * `parameters.docs.description.*`: these hand-built pages run in Canvas with
 * `layout: 'fullscreen'` and no `autodocs` tag, so there is no Docs page for
 * `description.*` to render on. See storybook-guideline.md "Hand-built docs
 * pages — render prose inline".
 *
 * Ships WITHOUT a `*.vrt.spec.ts` by design — every `Patterns/*` sibling (Form
 * States / Accessibility / Testing) is VRT-less, and the subject here is the
 * composition seam, not a new visual contract. See vrt-spec-guideline.md "docs
 * / token stories — VRT only when there is a genuine visual contract".
 */
const meta: Meta = {
  title: 'Patterns/Data Table',
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

const Page = ({ children }: { children: ReactNode }) => (
  <div className="max-w-3xl mx-auto px-8 py-12">{children}</div>
)

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-surface px-1 py-0.5 font-mono text-[0.85em] text-foreground">
    {children}
  </code>
)

// ---------------------------------------------------------------------------
// Live demo: lv1 Table + TanStack Table sorting.
// ---------------------------------------------------------------------------

type Person = { name: string; email: string; amount: number }

const DATA: Person[] = [
  { name: 'Aoi Tanaka', email: 'aoi@example.com', amount: 1200 },
  { name: 'Ren Suzuki', email: 'ren@example.com', amount: 350 },
  { name: 'Yui Sato', email: 'yui@example.com', amount: 980 },
  { name: 'Haru Ito', email: 'haru@example.com', amount: 4500 },
  { name: 'Mio Kato', email: 'mio@example.com', amount: 75 },
]

// v9 registers features explicitly. `text` / `alphanumeric` let the default
// `auto` sort resolve for the string columns; numbers need no registration.
// Both `features` and `columns` live at module scope so they stay stable
// across renders.
const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
})

const helper = createColumnHelper<typeof features, Person>()

const columns = helper.columns([
  helper.accessor('name', { header: 'Name' }),
  helper.accessor('email', { header: 'Email' }),
  helper.accessor('amount', {
    header: 'Amount',
    // Call getValue on the context: v9 methods lose `this` when destructured.
    cell: (info) => `$${info.getValue().toLocaleString()}`,
  }),
])

// Columns that read as numbers are end-aligned. The headless lib owns the data;
// alignment is a presentational choice the consumer makes on the Schatten side.
const NUMERIC = new Set(['amount'])

// Map TanStack's sort state (`false | 'asc' | 'desc'`) onto the ARIA `aria-sort`
// token. The consumer puts this on the <th> (TableHead forwards `...props`);
// Schatten Table never sets `aria-sort` itself.
const ariaSort = (sorted: false | 'asc' | 'desc') =>
  sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'

function SortableTableDemo() {
  const [sorting, setSorting] = useState<SortingState>([])

  const table = useTable({
    features,
    data: DATA,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
  })

  return (
    <Table hoverable>
      <TableCaption>Team members — click a column header to sort.</TableCaption>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              const sorted = header.column.getIsSorted()
              const align = NUMERIC.has(header.column.id) ? 'end' : 'start'
              return (
                <TableHead key={header.id} align={align} aria-sort={ariaSort(sorted)}>
                  {/* a11y: the click target is a real <button> (Tab-reachable,
                      Enter/Space), NOT an onClick on the bare <th>. `aria-sort`
                      stays on the <th>. */}
                  <Button
                    variant="tertiary"
                    size="sm"
                    icon={sorted === 'asc' ? ArrowUp : sorted === 'desc' ? ArrowDown : ArrowUpDown}
                    iconPosition="end"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </Button>
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getAllCells().map((cell) => (
              <TableCell key={cell.id} align={NUMERIC.has(cell.column.id) ? 'end' : 'start'}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** Entry page: the site link and why the logic stays out of lv1. */
export const Overview: Story = {
  name: 'Overview',
  render: () => (
    <Page>
      <PageTitle>Data Table</PageTitle>
      <Lead>
        lv1 <Code>Table</Code> draws the rows it is given and holds <strong>no</strong> sort, filter
        or pagination state. The <strong>Sorting</strong> story drives it with TanStack Table.
      </Lead>
      <SiteLink path="guides/data-table/">Data table</SiteLink>

      <SectionTitle>Contributor contract</SectionTitle>
      <Note>
        Keep table logic out of lv1: a component that owns sort state is a composition, and building
        one in would impose one table library on every consumer. <Code>@tanstack/react-table</Code>{' '}
        is a <Code>devDependency</Code> for this page only, never a production or peer dependency.
      </Note>
    </Page>
  ),
}

/**
 * Sorting (live). State lives in TanStack's `useTable`; the toggle is
 * a real <button> inside the <th>, and `aria-sort` is forwarded onto the <th>.
 */
export const Sorting: Story = {
  name: 'Sorting',
  render: () => (
    <Page>
      <PageTitle>Sorting</PageTitle>
      <Lead>
        Press a column header to sort. The toggle is a real <Code>{'<Button>'}</Code> inside the{' '}
        <Code>{'<th>'}</Code>, and <Code>aria-sort</Code> is passed to <Code>TableHead</Code>, which
        forwards it to the <Code>{'<th>'}</Code>.
      </Lead>
      <SortableTableDemo />
    </Page>
  ),
}
