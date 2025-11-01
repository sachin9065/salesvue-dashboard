import { DollarSign, Package, TrendingUp, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type KpiCardsProps = {
    kpis: {
        totalRevenue: number;
        totalProfit: number;
        totalSales: number;
        profitMargin: number;
    }
}

const formatCurrency = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
    return `$${value.toFixed(0)}`;
}

export function KpiCards({ kpis }: KpiCardsProps) {
    const kpiData = [
        { title: 'Total Revenue', value: formatCurrency(kpis.totalRevenue), icon: DollarSign, description: 'Total revenue from all sales' },
        { title: 'Total Profit', value: formatCurrency(kpis.totalProfit), icon: Wallet, description: 'Total profit from all sales' },
        { title: 'Total Sales', value: kpis.totalSales.toLocaleString(), icon: Package, description: 'Total number of sales transactions' },
        { title: 'Profit Margin', value: `${kpis.profitMargin.toFixed(1)}%`, icon: TrendingUp, description: 'Ratio of profit to revenue' },
    ];
    
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi) => (
                <Card key={kpi.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                        <kpi.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-headline">{kpi.value}</div>
                        <p className="text-xs text-muted-foreground">{kpi.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
