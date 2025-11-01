'use client';
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '../ui/chart';

type GrowthChartProps = {
    data: {
        month: string;
        growth: number;
    }[];
}

export function GrowthChart({ data }: GrowthChartProps) {
    const chartConfig = {
      growth: {
        label: 'Growth',
        color: 'hsl(var(--accent))',
      },
    };

    return (
        <ChartContainer config={chartConfig} className="h-72 w-full">
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        fontSize={12}
                    />
                    <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        fontSize={12}
                        tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="line" />}
                    />
                    <Line
                        dataKey="growth"
                        type="monotone"
                        stroke="var(--color-growth)"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
