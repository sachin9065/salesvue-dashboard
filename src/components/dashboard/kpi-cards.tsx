import { Users, TrendingUp, Target, UserCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type KpiCardsProps = {
    kpis: {
        totalEmployees: number;
        avgPerformance: number;
        avgAttendance: number;
        topPerformer: string;
    }
}

export function KpiCards({ kpis }: KpiCardsProps) {
    const kpiData = [
        { title: 'Total Employees', value: kpis.totalEmployees.toLocaleString(), icon: Users, description: 'Total number of employees' },
        { title: 'Avg. Performance', value: kpis.avgPerformance.toFixed(1), icon: TrendingUp, description: 'Average performance score' },
        { title: 'Avg. Attendance', value: `${kpis.avgAttendance.toFixed(1)}%`, icon: Target, description: 'Average employee attendance' },
        { title: 'Top Performer', value: kpis.topPerformer, icon: UserCheck, description: 'Employee with the highest score' },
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
