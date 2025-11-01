import { salesData, type Sale } from '@/lib/data';
import { KpiCards } from './kpi-cards';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { RevenueChart } from './revenue-chart';
import { GrowthChart } from './growth-chart';
import { TopPerformersTable } from './top-performers-table';

function processData(data: Sale[]) {
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);
  const totalSales = data.length;
  const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

  const kpis = {
    totalRevenue,
    totalProfit,
    totalSales,
    profitMargin,
  };

  const monthlyData = data.reduce((acc, sale) => {
    const month = sale.date.toLocaleString('default', { month: 'short', year: '2-digit' });
    if (!acc[month]) {
      acc[month] = { revenue: 0, profit: 0, date: new Date(sale.date.getFullYear(), sale.date.getMonth(), 1) };
    }
    acc[month].revenue += sale.revenue;
    acc[month].profit += sale.profit;
    return acc;
  }, {} as Record<string, { revenue: number; profit: number, date: Date }>);
  
  const sortedMonthlyData = Object.entries(monthlyData)
    .map(([month, values]) => ({ month: month.split(' ')[0], ...values }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const growthData = sortedMonthlyData.map((current, i, arr) => {
      if (i === 0) return { month: current.month, growth: 0 };
      const previous = arr[i-1];
      const growth = previous.revenue > 0 ? ((current.revenue - previous.revenue) / previous.revenue) * 100 : 0;
      return { month: current.month, growth: parseFloat(growth.toFixed(1)) };
  }).slice(-6); // Last 6 months

  const topProducts = Object.values(data.reduce((acc, { product, revenue }) => {
    acc[product] = acc[product] || { name: product, totalRevenue: 0 };
    acc[product].totalRevenue += revenue;
    return acc;
  }, {} as Record<string, { name: string, totalRevenue: number }>))
  .sort((a, b) => b.totalRevenue - a.totalRevenue)
  .slice(0, 5);

  const topRegions = Object.values(data.reduce((acc, { region, revenue }) => {
    acc[region] = acc[region] || { name: region, totalRevenue: 0 };
    acc[region].totalRevenue += revenue;
    return acc;
  }, {} as Record<string, { name: string, totalRevenue: number }>))
  .sort((a, b) => b.totalRevenue - a.totalRevenue)
  .slice(0, 5);

  return { kpis, revenueChartData: sortedMonthlyData.slice(-6), growthChartData: growthData, topProducts, topRegions };
}

export default function MainDashboard() {
  const data = processData(salesData);

  return (
    <div className="space-y-6">
        <KpiCards kpis={data.kpis} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Revenue vs. Profit</CardTitle>
                    <CardDescription>Last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                    <RevenueChart data={data.revenueChartData} />
                </CardContent>
            </Card>

            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Monthly Growth</CardTitle>
                    <CardDescription>Month-over-month revenue growth</CardDescription>
                </CardHeader>
                <CardContent>
                    <GrowthChart data={data.growthChartData} />
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Top Performers</CardTitle>
                <CardDescription>Top products and regions by revenue.</CardDescription>
            </CardHeader>
            <CardContent>
                <TopPerformersTable products={data.topProducts} regions={data.topRegions} />
            </CardContent>
        </Card>
    </div>
  );
}
