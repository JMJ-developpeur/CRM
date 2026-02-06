import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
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
  type ChartConfig,
} from "@/components/ui/chart";

interface PipelineFunnelProps {
  data: { status: string; label: string; count: number; fill: string }[];
  onBarClick?: (status: string) => void;
}

const chartConfig = {
  count: { label: "Contacts" },
  new: { label: "Nouveau", color: "var(--chart-1)" },
  contacted: { label: "Contacté", color: "var(--chart-2)" },
  qualified: { label: "Qualifié", color: "var(--chart-3)" },
  proposal: { label: "Proposition", color: "var(--chart-4)" },
  won: { label: "Gagné", color: "var(--chart-5)" },
} satisfies ChartConfig;

export function PipelineFunnel({ data, onBarClick }: PipelineFunnelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline</CardTitle>
        <CardDescription>Répartition par étape du funnel</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={data} accessibilityLayer>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              dataKey="count"
              radius={[4, 4, 0, 0]}
              cursor={onBarClick ? "pointer" : undefined}
              onClick={(barData) => {
                if (onBarClick && barData?.status) {
                  onBarClick(barData.status);
                }
              }}
            >
              {data.map((entry) => (
                <Cell key={entry.status} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
