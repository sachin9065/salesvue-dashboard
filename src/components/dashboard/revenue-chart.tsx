'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '../ui/chart';

type RevenueChartProps = {
    data: {
        month: string;
        revenue: number;
        profit: number;
    }[];
}

export function RevenueChart({ data }: RevenueChartProps) {
    const chartConfig = {
      revenue: {
        label: 'Revenue',
        color: 'hsl(var(--primary))',
      },
      profit: {
        label: 'Profit',
        color: 'hsl(var(--accent))',
      },
    };

    return (
        <ChartContainer config={chartConfig} className="h-72 w-full">
            <ResponsiveContainer>
                <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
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
                        tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <Tooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profit" fill="var(--color-profit)" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}
