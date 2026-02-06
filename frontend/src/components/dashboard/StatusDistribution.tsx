import { Pie, PieChart, Cell, Label } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";

interface StatusDistributionProps {
  data: { name: string; value: number; fill: string }[];
  total: number;
  onSliceClick?: (statusName: string) => void;
}

const chartConfig = {
  value: { label: "Contacts" },
  Nouveau: { label: "Nouveau", color: "var(--chart-1)" },
  Contacté: { label: "Contacté", color: "var(--chart-2)" },
  Qualifié: { label: "Qualifié", color: "var(--chart-3)" },
  Proposition: { label: "Proposition", color: "var(--chart-4)" },
  Gagné: { label: "Gagné", color: "var(--chart-5)" },
  Perdu: { label: "Perdu", color: "var(--chart-1)" },
} satisfies ChartConfig;

export function StatusDistribution({ data, total, onSliceClick }: StatusDistributionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Répartition</CardTitle>
        <CardDescription>Distribution par statut</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto h-[300px] w-full">
          <PieChart accessibilityLayer>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={100}
              strokeWidth={2}
              stroke="var(--background)"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  cursor={onSliceClick ? "pointer" : undefined}
                  onClick={() => onSliceClick?.(entry.name)}
                />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {total}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground text-sm"
                        >
                          contacts
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
