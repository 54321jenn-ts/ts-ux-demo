import { useState } from 'react'
import {
  Tabs, TabsContent, TabsList, TabsTrigger,
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Separator,
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
  Collapsible, CollapsibleContent, CollapsibleTrigger,
  ResizableHandle, ResizablePanel, ResizablePanelGroup,
  ScrollArea,
  Button, ButtonGroup, ButtonGroupSeparator,
  Badge,
  Checkbox,
  Switch,
  Slider,
  RadioGroup, RadioGroupItem,
  Toggle, ToggleGroup, ToggleGroupItem,
  Input, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupTextarea,
  Label,
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue,
  Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator, FieldSet, FieldLegend,
  Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
  Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle,
  Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle,
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
  HoverCard, HoverCardContent, HoverCardTrigger,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger,
  Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
  NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport,
  Alert, AlertAction, AlertDescription, AlertTitle,
  Spinner,
  Skeleton,
  Toaster,
  Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
  Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow,
  Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemFooter, ItemHeader, ItemMedia, ItemSeparator, ItemTitle,
  Kbd, KbdGroup,
  Combobox, ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList, ComboboxSeparator, ComboboxTrigger, ComboboxValue,
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut,
  AreaGraph, BarGraph, LineGraph, PieChart, ScatterGraph, Heatmap, Histogram, Boxplot, DotPlot, ChromatogramChart,
  Calendar,
  CodeEditor,
  TetraScienceIcon,
  InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot,
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
  Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger,
} from '@tetrascience-npm/tetrascience-react-ui'

// ─── Constants ───────────────────────────────────────────────────────────────

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

const CONNECTORS = [
  { name: 'CRL Apollo', version: 'v2.1.0', status: 'active', runs: 1204, last: '2 min ago' },
  { name: 'Waters Empower', version: 'v1.3.2', status: 'active', runs: 892, last: '5 min ago' },
  { name: 'Thermo SampleManager', version: 'v1.0.1', status: 'warning', runs: 341, last: '1 hr ago' },
  { name: 'Agilent OpenLab', version: 'v1.2.0', status: 'error', runs: 56, last: '3 hr ago' },
  { name: 'LabVantage LIMS', version: 'v1.1.0', status: 'inactive', runs: 0, last: 'Never' },
]

// Chart data in correct library format (x: number[], y: number[])
const DAYS = [0, 1, 2, 3, 4, 5, 6]

const LINE_DATA = {
  dataSeries: [
    { x: DAYS, y: [120, 145, 132, 167, 189, 98, 76], name: 'Throughput', color: COLORS[0] },
    { x: DAYS, y: [3, 5, 2, 8, 4, 1, 0], name: 'Errors', color: COLORS[3] },
  ],
}

const BAR_DATA = {
  dataSeries: [
    { x: [0, 1, 2, 3], y: [1204, 892, 341, 56], name: 'Files Processed', color: COLORS[0] },
  ],
}

const PIE_DATA = {
  dataSeries: {
    labels: ['Processed', 'Pending', 'Failed', 'Skipped'],
    values: [2493, 312, 47, 89],
    name: 'Pipeline Status',
  },
}

const AREA_DATA = {
  dataSeries: [
    {
      x: Array.from({ length: 24 }, (_, i) => i),
      y: Array.from({ length: 24 }, (_, i) => 40 + Math.sin(i / 3) * 20 + Math.random() * 10),
      name: 'Memory %',
      color: COLORS[0],
      fill: 'tozeroy' as const,
    },
  ],
}

const SCATTER_DATA = {
  dataSeries: [
    {
      x: Array.from({ length: 20 }, (_, i) => i * 0.5),
      y: Array.from({ length: 20 }, (_, i) => Math.sin(i) * 10 + Math.random() * 5),
      name: 'Run A',
      color: COLORS[0],
    },
    {
      x: Array.from({ length: 20 }, (_, i) => i * 0.5),
      y: Array.from({ length: 20 }, (_, i) => Math.cos(i) * 8 + Math.random() * 4),
      name: 'Run B',
      color: COLORS[1],
    },
  ],
}

const HEATMAP_DATA = {
  data: Array.from({ length: 7 }, () =>
    Array.from({ length: 24 }, () => Math.floor(Math.random() * 100))
  ),
  xLabels: Array.from({ length: 24 }, (_, i) => `${i}h`),
  yLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  xTitle: 'Hour',
  yTitle: 'Day',
  title: 'Pipeline Activity Heatmap',
}

const HISTOGRAM_DATA = {
  dataSeries: {
    x: Array.from({ length: 50 }, () => Math.random() * 500 + 50),
    name: 'Processing Time (ms)',
    color: COLORS[0],
  },
}

const BOXPLOT_DATA = {
  dataSeries: [
    { y: Array.from({ length: 30 }, () => 12 + Math.random() * 200), name: 'CRL Apollo', color: COLORS[0], x: ['CRL Apollo'] },
    { y: Array.from({ length: 30 }, () => 8 + Math.random() * 150), name: 'Waters', color: COLORS[1], x: ['Waters'] },
    { y: Array.from({ length: 30 }, () => 23 + Math.random() * 300), name: 'Thermo', color: COLORS[2], x: ['Thermo'] },
  ],
}

const DOTPLOT_DATA = {
  dataSeries: {
    x: Array.from({ length: 30 }, (_, i) => i),
    y: Array.from({ length: 30 }, (_, i) => 50 + Math.sin(i) * 20 + Math.random() * 15),
    name: 'Assay Results',
    color: COLORS[0],
  },
}

const CHROMATOGRAM_DATA = {
  series: [
    {
      x: Array.from({ length: 200 }, (_, i) => i * 0.1),
      y: Array.from({ length: 200 }, (_, i) =>
        Math.max(0,
          Math.exp(-Math.pow(i - 40, 2) / 50) * 100 +
          Math.exp(-Math.pow(i - 80, 2) / 30) * 70 +
          Math.exp(-Math.pow(i - 130, 2) / 80) * 50 +
          Math.random() * 2
        )
      ),
      name: 'UV 254nm',
      color: COLORS[0],
    },
  ],
  xAxisTitle: 'Retention Time (min)',
  yAxisTitle: 'Signal (mAU)',
  title: 'HPLC Chromatogram',
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

type BadgeVariant = 'default' | 'positive' | 'warning' | 'destructive' | 'outline'

function statusBadge(status: string): BadgeVariant {
  const map: Record<string, BadgeVariant> = {
    active: 'positive', warning: 'warning', error: 'destructive', inactive: 'outline',
  }
  return map[status] ?? 'default'
}

function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      {description && <p className="text-muted-foreground mt-1 text-sm">{description}</p>}
      <Separator className="mt-4" />
    </div>
  )
}

function DemoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{title}</h3>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  )
}

// ─── Tab: Overview ───────────────────────────────────────────────────────────

function OverviewTab() {
  return (
    <div className="space-y-8">
      <SectionHeader title="TetraScience Platform Overview" description="Live pipeline health and connector status" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Files', value: '2,941', delta: '+12%', v: 'positive' as BadgeVariant },
          { label: 'Active Connectors', value: '3', delta: '', v: 'default' as BadgeVariant },
          { label: 'Error Rate', value: '1.6%', delta: '-0.4%', v: 'warning' as BadgeVariant },
          { label: 'Avg. Latency', value: '67ms', delta: '+2ms', v: 'default' as BadgeVariant },
        ].map((s) => (
          <Card key={s.label}>
            <CardHeader>
              <CardDescription>{s.label}</CardDescription>
              <CardTitle className="text-3xl">{s.value}</CardTitle>
            </CardHeader>
            {s.delta && <CardFooter><Badge variant={s.v}>{s.delta}</Badge></CardFooter>}
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Pipeline Throughput (Weekly)</CardTitle>
          <CardDescription>Files processed per day vs error count</CardDescription>
        </CardHeader>
        <CardContent><LineGraph {...LINE_DATA} height={250} xTitle="Day" yTitle="Count" /></CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Files by Connector</CardTitle></CardHeader>
          <CardContent><BarGraph {...BAR_DATA} height={220} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Processing Status</CardTitle></CardHeader>
          <CardContent><PieChart {...PIE_DATA} height={220} /></CardContent>
        </Card>
      </div>
    </div>
  )
}

// ─── Tab: Connectors ─────────────────────────────────────────────────────────

function ConnectorsTab() {
  const [search, setSearch] = useState('')
  const filtered = CONNECTORS.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-8">
      <SectionHeader title="Connector Management" description="Table, Item list, Accordion, Alert, Avatar, DropdownMenu" />
      <div className="flex items-center gap-3">
        <Input placeholder="Search connectors..." value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs" />
        <Button>+ Add Connector</Button>
        <Button variant="outline">Refresh</Button>
      </div>
      <Card>
        <CardHeader><CardTitle>Registered Connectors</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableCaption>All registered TetraScience connectors</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Connector</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Runs</TableHead>
                <TableHead>Last Run</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(c => (
                <TableRow key={c.name}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <Avatar size="sm"><AvatarFallback>{c.name.slice(0, 2)}</AvatarFallback></Avatar>
                      {c.name}
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline">{c.version}</Badge></TableCell>
                  <TableCell><Badge variant={statusBadge(c.status)}>{c.status}</Badge></TableCell>
                  <TableCell>{c.runs.toLocaleString()}</TableCell>
                  <TableCell className="text-muted-foreground">{c.last}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">⋯</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View Logs</DropdownMenuItem>
                        <DropdownMenuItem>Edit Config</DropdownMenuItem>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem>Download Artifacts</DropdownMenuItem>
                            <DropdownMenuItem>Run Test</DropdownMenuItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>Total</TableCell>
                <TableCell>{CONNECTORS.reduce((a, c) => a + c.runs, 0).toLocaleString()}</TableCell>
                <TableCell colSpan={2} />
              </TableRow>
            </TableFooter>
          </Table>
        </CardContent>
      </Card>

      <Alert variant="warning">
        <AlertTitle>Degraded connector</AlertTitle>
        <AlertDescription>Thermo SampleManager has elevated latency. Check pipeline logs.</AlertDescription>
        <AlertAction><Button size="sm" variant="outline">View Logs</Button></AlertAction>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Connector error</AlertTitle>
        <AlertDescription>Agilent OpenLab has not run successfully in 3 hours.</AlertDescription>
        <AlertAction><Button size="sm" variant="outline">Diagnose</Button></AlertAction>
      </Alert>

      <Accordion type="single" collapsible>
        {CONNECTORS.map(c => (
          <AccordionItem key={c.name} value={c.name}>
            <AccordionTrigger>
              <span className="flex items-center gap-2">
                <Badge variant={statusBadge(c.status)}>{c.status}</Badge>
                {c.name} — {c.version}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 p-2">
                <p className="text-sm text-muted-foreground">Total runs: <strong>{c.runs}</strong></p>
                <p className="text-sm text-muted-foreground">Last run: <strong>{c.last}</strong></p>
                <div className="flex gap-2">
                  <Button size="sm">View Details</Button>
                  <Button size="sm" variant="outline">Edit</Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div>
        <h3 className="text-lg font-semibold mb-3">Item List</h3>
        <ItemGroup>
          {CONNECTORS.map(c => (
            <ItemSeparator key={c.name}>
              <Item>
                <ItemMedia>
                  <Avatar size="sm"><AvatarFallback>{c.name.slice(0, 2)}</AvatarFallback></Avatar>
                </ItemMedia>
                <ItemContent>
                  <ItemHeader>
                    <ItemTitle>{c.name}</ItemTitle>
                    <ItemDescription>{c.version}</ItemDescription>
                  </ItemHeader>
                  <ItemFooter>
                    <Badge variant={statusBadge(c.status)}>{c.status}</Badge>
                  </ItemFooter>
                </ItemContent>
                <ItemActions>
                  <Button size="sm" variant="ghost">Edit</Button>
                </ItemActions>
              </Item>
            </ItemSeparator>
          ))}
        </ItemGroup>
      </div>
    </div>
  )
}

// ─── Tab: Charts ─────────────────────────────────────────────────────────────

function ChartsTab() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Scientific Data Visualization" description="Area, Bar, Line, Pie, Scatter, Heatmap, Histogram, Boxplot, DotPlot, ChromatogramChart" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Area Graph — Memory Usage (24h)</CardTitle></CardHeader>
          <CardContent><AreaGraph {...AREA_DATA} height={220} xTitle="Hour" yTitle="Memory %" /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Scatter Graph — Assay Replicates</CardTitle></CardHeader>
          <CardContent><ScatterGraph {...SCATTER_DATA} height={220} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Histogram — Processing Time</CardTitle></CardHeader>
          <CardContent><Histogram {...HISTOGRAM_DATA} height={220} xTitle="ms" yTitle="Count" /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Heatmap — Hourly Pipeline Activity</CardTitle></CardHeader>
          <CardContent><Heatmap {...HEATMAP_DATA} height={220} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Boxplot — Connector Latencies</CardTitle></CardHeader>
          <CardContent><Boxplot {...BOXPLOT_DATA} height={220} yTitle="Response Time (ms)" /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Dot Plot — Sample Assay Results</CardTitle></CardHeader>
          <CardContent><DotPlot {...DOTPLOT_DATA} height={220} /></CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Chromatogram — UV 254nm HPLC Trace</CardTitle>
          <CardDescription>Simulated HPLC run with three elution peaks</CardDescription>
        </CardHeader>
        <CardContent><ChromatogramChart {...CHROMATOGRAM_DATA} height={280} /></CardContent>
      </Card>
    </div>
  )
}

// ─── Tab: Forms ──────────────────────────────────────────────────────────────

function FormsTab() {
  const [sliderVal, setSliderVal] = useState([42])
  const [switchVal, setSwitchVal] = useState(false)
  const [checkVal, setCheckVal] = useState(false)
  const [radioVal, setRadioVal] = useState('prod')
  const [otpVal, setOtpVal] = useState('')
  const [codeVal, setCodeVal] = useState([
    '# Python connector config',
    'config = {',
    '    "endpoint": "https://api.example.com",',
    '    "api_key": "${API_KEY}",',
    '    "timeout": 30,',
    '    "gzip_compress_level": 0,  # Required for parquet files',
    '}',
  ].join('\n'))
  const [calDate, setCalDate] = useState<Date | undefined>(new Date())
  const [comboVal, setComboVal] = useState('')

  return (
    <div className="space-y-10">
      <SectionHeader title="Forms & Controls" description="Button, Badge, Toggle, Input, Select, Combobox, Calendar, CodeEditor, OTP, Slider" />

      <DemoBlock title="Buttons">
        <ButtonGroup>
          <Button>Primary</Button>
          <ButtonGroupSeparator />
          <Button variant="secondary">Secondary</Button>
          <ButtonGroupSeparator />
          <Button variant="outline">Outline</Button>
          <ButtonGroupSeparator />
          <Button variant="ghost">Ghost</Button>
          <ButtonGroupSeparator />
          <Button variant="destructive">Delete</Button>
        </ButtonGroup>
        <div className="flex gap-2 flex-wrap">
          <Button size="lg">Large</Button>
          <Button size="sm">Small</Button>
          <Button size="icon">⚙</Button>
          <Button disabled>Disabled</Button>
          <Button><Spinner size="sm" className="mr-2" />Loading</Button>
        </div>
      </DemoBlock>

      <DemoBlock title="Badges">
        {(['default', 'positive', 'warning', 'destructive', 'info', 'outline', 'secondary'] as const).map(v => (
          <Badge key={v} variant={v}>{v}</Badge>
        ))}
      </DemoBlock>

      <DemoBlock title="Toggle & ToggleGroup">
        <Toggle>Bold</Toggle>
        <Toggle variant="outline">Italic</Toggle>
        <ToggleGroup type="single" defaultValue="json">
          <ToggleGroupItem value="json">JSON</ToggleGroupItem>
          <ToggleGroupItem value="yaml">YAML</ToggleGroupItem>
          <ToggleGroupItem value="toml">TOML</ToggleGroupItem>
        </ToggleGroup>
      </DemoBlock>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FieldSet>
          <FieldLegend>Connector Configuration</FieldLegend>
          <Field>
            <FieldLabel>Endpoint URL</FieldLabel>
            <FieldContent>
              <InputGroup>
                <InputGroupAddon>https://</InputGroupAddon>
                <InputGroupInput placeholder="api.tetrascience.com" />
              </InputGroup>
            </FieldContent>
          </Field>
          <Field>
            <FieldLabel>Environment</FieldLabel>
            <FieldContent>
              <Select defaultValue="prod">
                <SelectTrigger><SelectValue placeholder="Select environment" /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Environments</SelectLabel>
                    <SelectItem value="dev">Development</SelectItem>
                    <SelectItem value="uat">UAT</SelectItem>
                    <SelectSeparator />
                    <SelectItem value="prod">Production</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FieldContent>
          </Field>
          <Field>
            <FieldLabel>API Key</FieldLabel>
            <FieldContent>
              <InputGroup>
                <InputGroupInput type="password" placeholder="ts_key_..." />
                <InputGroupButton>
                  <Button size="sm" variant="ghost">Show</Button>
                </InputGroupButton>
              </InputGroup>
            </FieldContent>
            <FieldDescription>Your TetraScience API key from platform settings.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Notes</FieldLabel>
            <FieldContent>
              <InputGroupTextarea placeholder="Optional configuration notes..." rows={3} />
            </FieldContent>
          </Field>
          <FieldSeparator />
          <Field>
            <FieldGroup>
              <Switch checked={switchVal} onCheckedChange={setSwitchVal} />
              <FieldLabel>Enable heartbeat monitoring</FieldLabel>
            </FieldGroup>
            <FieldDescription>Sends periodic health pings to TDP.</FieldDescription>
          </Field>
          <Field>
            <FieldGroup>
              <Checkbox checked={checkVal} onCheckedChange={v => setCheckVal(!!v)} />
              <FieldLabel>Pass gzip_compress_level=0</FieldLabel>
            </FieldGroup>
            <FieldDescription>Required for parquet files to avoid silent compression.</FieldDescription>
          </Field>
        </FieldSet>

        <div className="space-y-6">
          <FieldSet>
            <FieldLegend>Deployment Target</FieldLegend>
            <RadioGroup value={radioVal} onValueChange={setRadioVal}>
              {['dev', 'uat', 'prod'].map(env => (
                <Field key={env}>
                  <FieldGroup>
                    <RadioGroupItem value={env} />
                    <FieldLabel>{env.toUpperCase()}</FieldLabel>
                  </FieldGroup>
                </Field>
              ))}
            </RadioGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>Concurrency Limit: {sliderVal[0]}</FieldLegend>
            <Field>
              <FieldContent>
                <Slider value={sliderVal} onValueChange={setSliderVal} min={1} max={100} step={1} />
              </FieldContent>
            </Field>
          </FieldSet>

          <FieldSet>
            <FieldLegend>MFA Code</FieldLegend>
            <Field>
              <FieldContent>
                <InputOTP maxLength={6} value={otpVal} onChange={setOtpVal}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FieldContent>
            </Field>
          </FieldSet>

          <div>
            <Label className="mb-2 block">Schedule Date</Label>
            <Calendar mode="single" selected={calDate} onSelect={setCalDate} />
          </div>
        </div>
      </div>

      <div>
        <Label className="mb-2 block">Connector Config (CodeEditor)</Label>
        <CodeEditor
          value={codeVal}
          onChange={(v) => setCodeVal(v ?? '')}
          language="python"
          height={180}
        />
      </div>

      <div>
        <Label className="mb-2 block">Search Connectors (Combobox)</Label>
        <Combobox value={comboVal} onValueChange={(v) => setComboVal(v ?? '')}>
          <ComboboxTrigger>
            <ComboboxValue placeholder="Select a connector..." />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput placeholder="Search..." />
            <ComboboxList>
              <ComboboxEmpty>No connectors found.</ComboboxEmpty>
              <ComboboxGroup>
                <ComboboxLabel>Available Connectors</ComboboxLabel>
                {CONNECTORS.map(c => (
                  <ComboboxItem key={c.name} value={c.name}>{c.name}</ComboboxItem>
                ))}
                <ComboboxSeparator />
                <ComboboxItem value="__new">+ Add new connector</ComboboxItem>
              </ComboboxGroup>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>

      <div>
        <Label className="mb-2 block">Command Palette</Label>
        <Command className="border rounded-lg max-w-sm">
          <CommandInput placeholder="Type a command..." />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Connectors">
              <CommandItem>Run connector</CommandItem>
              <CommandItem>View logs <CommandShortcut>⌘L</CommandShortcut></CommandItem>
              <CommandItem>Edit config <CommandShortcut>⌘E</CommandShortcut></CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Pipeline">
              <CommandItem>Trigger pipeline</CommandItem>
              <CommandItem>View pipeline status</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </div>
  )
}

// ─── Tab: UI ─────────────────────────────────────────────────────────────────

function UITab() {
  const [sheetOpen, setSheetOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="space-y-10">
      <SectionHeader title="UI Components" description="Dialog, Sheet, Drawer, Tooltip, HoverCard, Skeleton, Spinner, Avatar, Kbd, Carousel, ResizablePanel, ScrollArea, Collapsible" />

      <DemoBlock title="Spinners">
        {(['sm', 'md', 'lg'] as const).map(s => <Spinner key={s} size={s} />)}
      </DemoBlock>

      <DemoBlock title="Skeletons">
        <div className="space-y-2 w-64">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </DemoBlock>

      <DemoBlock title="Avatars">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>JM</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>TS</AvatarFallback>
          <AvatarBadge className="bg-green-500 border-2 border-background w-3 h-3 rounded-full" />
        </Avatar>
        <AvatarGroup>
          {CONNECTORS.slice(0, 4).map(c => (
            <Avatar key={c.name} size="sm"><AvatarFallback>{c.name.slice(0, 2)}</AvatarFallback></Avatar>
          ))}
          <AvatarGroupCount>+{CONNECTORS.length - 4}</AvatarGroupCount>
        </AvatarGroup>
      </DemoBlock>

      <DemoBlock title="Kbd Shortcuts">
        <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
        <KbdGroup><Kbd>Ctrl</Kbd><Kbd>Shift</Kbd><Kbd>P</Kbd></KbdGroup>
      </DemoBlock>

      <DemoBlock title="Tooltip">
        <Tooltip>
          <TooltipTrigger asChild><Button variant="outline">Hover me</Button></TooltipTrigger>
          <TooltipContent>Opens the TetraScience connector config</TooltipContent>
        </Tooltip>
      </DemoBlock>

      <DemoBlock title="HoverCard">
        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="link">@ts-crl-apollo-connector</Button>
          </HoverCardTrigger>
          <HoverCardContent>
            <div className="space-y-1">
              <p className="text-sm font-semibold">CRL Apollo Connector v2.1.0</p>
              <p className="text-xs text-muted-foreground">Converts Apollo CSV output to IDS format. Supports multi-plate.</p>
              <Badge variant="positive">active</Badge>
            </div>
          </HoverCardContent>
        </HoverCard>
      </DemoBlock>

      <DemoBlock title="Dialog">
        <Dialog>
          <DialogTrigger asChild><Button>Open Dialog</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Deploy Connector</DialogTitle>
              <DialogDescription>Deploy CRL Apollo v2.1.0 to the selected environment.</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Select defaultValue="dev">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="dev">Development</SelectItem>
                  <SelectItem value="uat">UAT</SelectItem>
                  <SelectItem value="prod">Production</SelectItem>
                </SelectContent>
              </Select>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button>Deploy</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoBlock>

      <DemoBlock title="AlertDialog">
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="destructive">Delete Connector</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete CRL Apollo?</AlertDialogTitle>
              <AlertDialogDescription>Permanently removes the connector and all pipeline runs. Cannot be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DemoBlock>

      <DemoBlock title="Sheet">
        <Button variant="outline" onClick={() => setSheetOpen(true)}>Open Sheet</Button>
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Connector Logs</SheetTitle>
              <SheetDescription>Recent pipeline run logs for CRL Apollo</SheetDescription>
            </SheetHeader>
            <div className="mt-4 space-y-2">
              {['[INFO] File ingested: sample_001.csv', '[INFO] Parsing complete: 96 wells', '[WARN] Missing well D7 data', '[INFO] IDS output written', '[INFO] Run complete in 1.2s'].map((log, i) => (
                <p key={i} className="text-xs font-mono text-muted-foreground">{log}</p>
              ))}
            </div>
            <SheetFooter className="mt-6">
              <SheetClose asChild><Button variant="outline">Close</Button></SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </DemoBlock>

      <DemoBlock title="Drawer">
        <Button variant="outline" onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Pipeline Configuration</DrawerTitle>
              <DrawerDescription>Configure CRL Apollo pipeline settings</DrawerDescription>
            </DrawerHeader>
            <div className="p-4 space-y-4">
              <Field>
                <FieldLabel>Max retries</FieldLabel>
                <FieldContent><Input type="number" defaultValue={3} /></FieldContent>
              </Field>
              <Field>
                <FieldLabel>Timeout (seconds)</FieldLabel>
                <FieldContent><Input type="number" defaultValue={30} /></FieldContent>
              </Field>
            </div>
            <DrawerFooter>
              <Button>Save</Button>
              <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </DemoBlock>

      <DemoBlock title="Collapsible">
        <Collapsible className="border rounded-lg p-4 w-full max-w-sm">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between">Advanced Settings <span>▾</span></Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3 space-y-2">
            <Field>
              <FieldGroup><Switch /><FieldLabel>Enable debug logging</FieldLabel></FieldGroup>
            </Field>
            <Field>
              <FieldGroup><Switch /><FieldLabel>Dry-run mode</FieldLabel></FieldGroup>
            </Field>
          </CollapsibleContent>
        </Collapsible>
      </DemoBlock>

      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Resizable Panels</h3>
        <ResizablePanelGroup orientation="horizontal" className="border rounded-lg h-40">
          <ResizablePanel defaultSize={30}>
            <div className="p-4 h-full">
              <p className="text-sm font-medium">File Browser</p>
              <p className="text-xs text-muted-foreground mt-1">sample_001.csv</p>
              <p className="text-xs text-muted-foreground">sample_002.csv</p>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel>
            <div className="p-4 h-full">
              <p className="text-sm font-medium">Preview</p>
              <p className="text-xs text-muted-foreground mt-1">Select a file to preview</p>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Carousel</h3>
        <Carousel className="max-w-lg">
          <CarouselContent>
            {CONNECTORS.map(c => (
              <CarouselItem key={c.name}>
                <Card>
                  <CardHeader>
                    <CardTitle>{c.name}</CardTitle>
                    <CardDescription>{c.version}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant={statusBadge(c.status)}>{c.status}</Badge>
                    <p className="text-sm text-muted-foreground mt-2">{c.runs} runs · last {c.last}</p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">ScrollArea</h3>
        <ScrollArea className="h-40 border rounded-lg p-4">
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i} className="text-xs font-mono text-muted-foreground">[{new Date().toISOString()}] Pipeline run {i + 1} complete</p>
          ))}
        </ScrollArea>
      </div>
    </div>
  )
}

// ─── Tab: Navigation ─────────────────────────────────────────────────────────

function NavigationTab() {
  return (
    <div className="space-y-10">
      <SectionHeader title="Navigation Components" description="Breadcrumb, NavigationMenu, Menubar" />

      <DemoBlock title="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#">TetraScience</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#">Connectors</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>CRL Apollo v2.1.0</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </DemoBlock>

      <DemoBlock title="NavigationMenu">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Connectors</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid gap-2 p-4 w-48">
                  {CONNECTORS.map(c => (
                    <NavigationMenuLink key={c.name} className="text-sm cursor-pointer hover:underline">{c.name}</NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Pipelines</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="p-4 w-48 text-sm text-muted-foreground">No pipelines configured.</div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className="text-sm px-4 py-2">Docs</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuViewport />
          <NavigationMenuIndicator />
        </NavigationMenu>
      </DemoBlock>

      <DemoBlock title="Menubar">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New Connector <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
              <MenubarItem>Open <MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Export</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>As JSON</MenubarItem>
                  <MenubarItem>As YAML</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem>Exit</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem checked>Show Logs</MenubarCheckboxItem>
              <MenubarCheckboxItem>Show Metrics</MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarRadioGroup value="grid">
                <MenubarLabel>Layout</MenubarLabel>
                <MenubarRadioItem value="grid">Grid</MenubarRadioItem>
                <MenubarRadioItem value="list">List</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Help</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Documentation</MenubarItem>
              <MenubarItem>Release Notes</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </DemoBlock>
    </div>
  )
}

// ─── App Shell ───────────────────────────────────────────────────────────────

export default function App() {
  return (
    <TooltipProvider>
      <Toaster />
      <div className="min-h-screen bg-background text-foreground">
        <header className="border-b px-6 py-3 flex items-center gap-3">
          <TetraScienceIcon className="h-6 w-6" />
          <span className="font-semibold text-lg">TetraScience React UI — Component Demo</span>
          <Badge variant="outline" className="ml-auto">v0.5.0-beta.35.1</Badge>
        </header>
        <main className="px-6 py-8 max-w-7xl mx-auto">
          <Tabs defaultValue="overview">
            <TabsList className="mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="connectors">Connectors</TabsTrigger>
              <TabsTrigger value="charts">Charts</TabsTrigger>
              <TabsTrigger value="forms">Forms</TabsTrigger>
              <TabsTrigger value="ui">UI</TabsTrigger>
              <TabsTrigger value="navigation">Navigation</TabsTrigger>
            </TabsList>
            <TabsContent value="overview"><OverviewTab /></TabsContent>
            <TabsContent value="connectors"><ConnectorsTab /></TabsContent>
            <TabsContent value="charts"><ChartsTab /></TabsContent>
            <TabsContent value="forms"><FormsTab /></TabsContent>
            <TabsContent value="ui"><UITab /></TabsContent>
            <TabsContent value="navigation"><NavigationTab /></TabsContent>
          </Tabs>
        </main>
      </div>
    </TooltipProvider>
  )
}
