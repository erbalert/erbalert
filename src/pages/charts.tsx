import { Database } from "lucide-react"
import {
  BarChartShadcn,
  ChartCardShadcn,
  DonutChartShadcn,
  GaugeChartShadcn,
  LineChartShadcn,
  StatCardShadcn,
  graphColor,
  graphHues,
} from "@/components/ui/chart-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

const times = [
  "17:30",
  "17:45",
  "18:00",
  "18:15",
  "18:30",
  "18:45",
  "19:00",
  "19:15",
  "19:30",
  "19:45",
  "20:00",
]
const wave = (base: number, amp: number, phase: number) =>
  times.map((_, i) =>
    Math.round(
      base +
        amp * Math.sin(i * 0.9 + phase) +
        amp * 0.4 * Math.cos(i * 2.1 + phase)
    )
  )
const lines = [
  { name: "Metric 1", data: wave(15, 8, 0) },
  { name: "Metric 2", data: wave(30, 8, 1) },
  { name: "Metric 3", data: wave(42, 8, 2) },
  { name: "Metric 4", data: wave(54, 8, 3) },
  { name: "Metric 5", data: wave(66, 8, 4) },
  { name: "Metric 6", data: wave(80, 8, 5) },
]
const objects = ["Object 1", "Object 2", "Object 3", "Object 4", "Object 5"]
const bars = [
  { name: "Metric 1", data: [50, 36, 20, 30, 70] },
  { name: "Metric 2", data: [34, 66, 12, 22, 48] },
  { name: "Metric 3", data: [26, 18, 16, 14, 30] },
]
const donut = [
  { name: "Metric 1", value: 38 },
  { name: "Metric 2", value: 12 },
  { name: "Metric 3", value: 24 },
  { name: "Metric 4", value: 26 },
]
const gauge = [
  { name: "Metric 1", value: 45 },
  { name: "Metric 2", value: 15 },
  { name: "Metric 3", value: 40 },
]

export function ChartsPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Graphs</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Graph Colors</h2>
        <div className="grid grid-cols-[110px_1fr] items-center gap-x-4 gap-y-1">
          {(
            [
              ["Dark Accent", "dark"],
              ["Primary", ""],
              ["Light Accent 50%", "50"],
              ["30%", "30"],
              ["20%", "20"],
              ["10%", "10"],
            ] as const
          ).map(([name, tone]) => (
            <div key={name} className="contents">
              <span className={caption}>{name}</span>
              <div className="flex gap-1.5">
                {graphHues.map((h) => (
                  <span
                    key={h}
                    title={`graph-${h}${tone ? "-" + tone : ""}`}
                    className="size-7 rounded-[6px]"
                    style={{ background: graphColor(h, tone) }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className={`${caption} mt-2`}>
          15 цветов: red, orange, yellow, lime, green, teal, cyan, blue, indigo,
          violet, magenta, pink, stone, slate, brown. Токены{" "}
          <code>--graph-red</code>, <code>--graph-red-dark</code>,{" "}
          <code>--graph-red-50</code> и классы <code>bg-graph-red</code> и так
          далее.
        </p>
      </section>

      <section>
        <h2 className={heading}>Графики</h2>
        <div className="grid grid-cols-2 gap-5">
          <ChartCardShadcn title="Chart Name">
            <LineChartShadcn
              smooth
              series={lines}
              labels={times}
              labelEvery={2}
            />
          </ChartCardShadcn>
          <ChartCardShadcn title="Chart Name">
            <LineChartShadcn
              series={lines.slice(0, 5)}
              labels={times}
              labelEvery={2}
            />
          </ChartCardShadcn>
          <ChartCardShadcn title="Chart Name">
            <BarChartShadcn series={bars.slice(0, 2)} labels={objects} />
          </ChartCardShadcn>
          <ChartCardShadcn title="Chart Name">
            <BarChartShadcn stacked series={bars} labels={objects} />
          </ChartCardShadcn>
          <ChartCardShadcn title="Chart Name" className="items-center">
            <DonutChartShadcn data={donut} value="1000" caption="Warning" />
          </ChartCardShadcn>
          <ChartCardShadcn title="Chart Name" className="items-center">
            <GaugeChartShadcn data={gauge} value="1000" caption="Major" />
          </ChartCardShadcn>
        </div>
      </section>

      <section>
        <h2 className={heading}>Карточки</h2>
        <div className="grid grid-cols-3 gap-4">
          <StatCardShadcn
            percent={78}
            value="780"
            caption="Normal Subnets Loading"
            color={graphColor("indigo")}
          />
          <StatCardShadcn
            percent={22}
            value="220"
            caption="Warning Subnets Loading"
            color={graphColor("teal")}
          />
          <StatCardShadcn
            percent={0}
            value="0"
            caption="Critical Subnets Loading"
            color={graphColor("red")}
          />
          <StatCardShadcn
            icon={<Database />}
            value="220 Gb"
            caption="Total Storage"
            color={graphColor("indigo")}
          />
          <StatCardShadcn
            icon={<Database />}
            value="220 Gb"
            caption="Total Storage"
            color={graphColor("teal")}
          />
          <StatCardShadcn
            icon={<Database />}
            value="220 Gb"
            caption="Total Storage"
            color={graphColor("red")}
          />
        </div>
      </section>
    </main>
  )
}
