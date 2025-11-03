import { salesData } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { GrowthChart } from '@/components/dashboard/growth-chart';
import { TopPerformersTable } from '@/components/dashboard/top-performers-table';
import { KpiCards } from '@/components/dashboard/kpi-cards';

// This is a simplified example. In a real app, you'd calculate this from salesData.
const salesKpis = {
    totalEmployees: 4, // placeholder value
    avgPerformance: 75000,
    avgAttendance: 12000,
    topPerformer: 'Starlight Sneakers',
};

const revenueData = [
    { month: "Jan", revenue: 4500, profit: 1200 },
    { month: "Feb", revenue: 5200, profit: 1500 },
    { month: "Mar", revenue: 6100, profit: 1800 },
    { month: "Apr", revenue: 5800, profit: 1600 },
    { month: "May", revenue: 6500, profit: 2000 },
    { month: "Jun", revenue: 7200, profit: 2300 },
];

const growthData = [
    { month: "Jan", growth: 10 },
    { month: "Feb", growth: 15 },
    { month: "Mar", growth: 12 },
    { month: "Apr", growth: 18 },
    { month: "May", growth: 20 },
    { month: "Jun", growth: 25 },
];

const topProducts = [
    { name: "Starlight Sneakers", totalRevenue: 120000 },
    { name: "Quantum Quench", totalRevenue: 95000 },
    { name: "Pixel Puzzles", totalRevenue: 80000 },
];

const topRegions = [
    { name: "North America", totalRevenue: 150000 },
    { name: "Europe", totalRevenue: 110000 },
    { name: "Asia", totalRevenue: 90000 },
];


export default function Home() {
  return (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl font-bold">Sales Overview</h1>
        </div>

        {/* The kpi-cards component is generic, so we can reuse it with different data */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">$45,231.89</div>
                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Profit</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">$12,876.33</div>
                    <p className="text-xs text-muted-foreground">+18.3% from last month</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">+1,204</div>
                    <p className="text-xs text-muted-foreground">+15% from last month</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Regions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">4</div>
                    <p className="text-xs text-muted-foreground">All regions reporting</p>
                </CardContent>
            </Card>
        </div>


        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Revenue & Profit</CardTitle>
            </CardHeader>
            <CardContent>
                <RevenueChart data={revenueData} />
            </CardContent>
            </Card>
            <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Growth</CardTitle>
            </CardHeader>
            <CardContent>
                <GrowthChart data={growthData} />
            </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
            <CardTitle>Top Performers</CardTitle>
            </CardHeader>
            <CardContent>
                <TopPerformersTable products={topProducts} regions={topRegions} />
            </CardContent>
        </Card>
    </div>
  );
}
