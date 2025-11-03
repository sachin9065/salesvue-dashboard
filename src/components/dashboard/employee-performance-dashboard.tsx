'use client';
import { collection, query } from "firebase/firestore";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import type { Employee } from "@/lib/data";
import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from "../ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { KpiCards } from "./kpi-cards";
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis, LineChart, Line } from "recharts";
import { ChartContainer, ChartTooltipContent } from "../ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { PlusCircle } from "lucide-react";
import { AddEmployeeForm } from "./add-employee-form";

const COLORS = {
  Excellent: "hsl(var(--chart-1))",
  Good: "hsl(var(--chart-2))",
  Average: "hsl(var(--chart-3))",
  Poor: "hsl(var(--chart-4))",
};

export default function EmployeePerformanceDashboard() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const employeesCollection = useMemoFirebase(() => {
      if (!firestore || !user) return null;
      return collection(firestore, 'employees');
  }, [firestore, user]);

  const employeesQuery = useMemoFirebase(() => {
      if (!employeesCollection) return null;
      return query(employeesCollection);
  }, [employeesCollection]);
  
  const { data: employees, isLoading: isDataLoading } = useCollection<Employee>(employeesQuery);

  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);

  const {
    kpis,
    departmentPerformance,
    ratingDistribution,
    monthlyTrend,
    filteredEmployees
  } = useMemo(() => {
    if (!employees) {
      return { kpis: null, departmentPerformance: [], ratingDistribution: [], monthlyTrend: [], filteredEmployees: [] };
    }

    const filtered = employees.filter(e => 
      (selectedMonth === 'All' || e.month === selectedMonth) &&
      (selectedDepartment === 'All' || e.department === selectedDepartment)
    );

    if (filtered.length === 0) {
      return { kpis: {
        totalEmployees: 0,
        avgPerformance: 0,
        avgAttendance: 0,
        topPerformer: 'N/A'
      }, departmentPerformance: [], ratingDistribution: [], monthlyTrend: [], filteredEmployees: [] };
    }
    
    const totalEmployees = filtered.length;
    const avgPerformance = filtered.reduce((acc, e) => acc + e.performanceScore, 0) / totalEmployees;
    const avgAttendance = filtered.reduce((acc, e) => acc + e.attendance, 0) / totalEmployees;

    const topPerformer = filtered.reduce((top, current) => 
      current.performanceScore > top.performanceScore ? current : top,
      filtered[0]
    );

    const departments = [...new Set(filtered.map(e => e.department))];
    const deptPerf = departments.map(dept => {
      const deptEmployees = filtered.filter(e => e.department === dept);
      const avg = deptEmployees.length > 0 ? deptEmployees.reduce((acc, e) => acc + e.performanceScore, 0) / deptEmployees.length : 0;
      return { name: dept, value: parseFloat(avg.toFixed(1)) };
    });

    const ratings = ['Excellent', 'Good', 'Average', 'Poor'];
    const ratingDist = ratings.map(rating => ({
      name: rating,
      value: filtered.filter(e => e.rating === rating).length,
    }));

    const months = [...new Set(employees.map(e => e.month))].sort((a, b) => new Date(a + " 1, 2023").getTime() - new Date(b + " 1, 2023").getTime());
    const trend = months.map(month => {
        const monthEmployees = employees.filter(e => e.month === month);
        const avg = monthEmployees.length > 0 ? monthEmployees.reduce((acc, e) => acc + e.performanceScore, 0) / monthEmployees.length : 0;
        return { name: month, value: parseFloat(avg.toFixed(1)) };
    });

    return {
      kpis: {
        totalEmployees,
        avgPerformance: parseFloat(avgPerformance.toFixed(1)),
        avgAttendance: parseFloat(avgAttendance.toFixed(1)),
        topPerformer: topPerformer.name
      },
      departmentPerformance: deptPerf,
      ratingDistribution: ratingDist,
      monthlyTrend: trend,
      filteredEmployees: filtered
    };

  }, [employees, selectedMonth, selectedDepartment]);

  const allMonths = useMemo(() => employees ? ['All', ...new Set(employees.map(e => e.month))] : ['All'], [employees]);
  const allDepartments = useMemo(() => employees ? ['All', ...new Set(employees.map(e => e.department))] : ['All'], [employees]);
  
  const renderDashboard = () => {
    if (employees && employees.length === 0) {
        return (
            <Card className="text-center p-8">
                <CardTitle>No Employee Data Found</CardTitle>
                <CardDescription>
                    There is no employee performance data available in the database.
                    Click the button above to add an employee.
                </CardDescription>
            </Card>
        );
    }

    return (
        <>
            {kpis && <KpiCards kpis={kpis} />}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Department-wise Average Performance</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{}} className="h-72 w-full">
                        <ResponsiveContainer>
                            <BarChart data={departmentPerformance}>
                                <CartesianGrid vertical={false} />
                                <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                                <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                                <Tooltip content={<ChartTooltipContent />} />
                                <Bar dataKey="value" fill="hsl(var(--primary))" radius={4} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
                </Card>
                <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Rating Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{}} className="h-72 w-full">
                    <ResponsiveContainer>
                        <PieChart>
                            <Tooltip content={<ChartTooltipContent />} />
                            <Legend />
                            <Pie data={ratingDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {ratingDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                <CardTitle>Monthly Performance Trend</CardTitle>
                </CardHeader>
                <CardContent>
                <ChartContainer config={{}} className="h-72 w-full">
                    <ResponsiveContainer>
                        <LineChart data={monthlyTrend}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                            <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                            <Tooltip content={<ChartTooltipContent />} />
                            <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))" }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Employee Data</CardTitle>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Performance Score</TableHead>
                        <TableHead>Attendance (%)</TableHead>
                        <TableHead>Projects Completed</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Month</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {filteredEmployees.map((employee) => (
                        <TableRow key={employee.id}>
                        <TableCell>{employee.name}</TableCell>
                        <TableCell>{employee.department}</TableCell>
                        <TableCell>{employee.performanceScore}</TableCell>
                        <TableCell>{employee.attendance}</TableCell>
                        <TableCell>{employee.projectsCompleted}</TableCell>
                        <TableCell><Badge variant={employee.rating === 'Excellent' ? 'default' : employee.rating === 'Good' ? 'secondary' : 'destructive'}>{employee.rating}</Badge></TableCell>
                        <TableCell>{employee.month}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </>
    )
  }

  if (isUserLoading || isDataLoading) {
    return (
        <div className="space-y-6">
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <Skeleton className="h-9 w-64" />
                <div className="flex gap-4">
                    <Skeleton className="h-10 w-[180px]" />
                    <Skeleton className="h-10 w-[180px]" />
                    <Skeleton className="h-10 w-32" />
                </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <Skeleton className="lg:col-span-3 h-80" />
                <Skeleton className="lg:col-span-2 h-80" />
            </div>
            <Skeleton className="h-96" />
        </div>
    );
  }

  return (
    <div className="space-y-6">
        <AddEmployeeForm isOpen={isAddEmployeeOpen} onOpenChange={setIsAddEmployeeOpen} />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl font-bold">Employee Performance Analytics</h1>
            <div className="flex items-center gap-4">
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Select Month" />
                </SelectTrigger>
                <SelectContent>
                {allMonths.map(month => <SelectItem key={month} value={month}>{month}</SelectItem>)}
                </SelectContent>
            </Select>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                {allDepartments.map(dept => <SelectItem key={dept} value={dept}>{dept}</SelectItem>)}
                </SelectContent>
            </Select>
            <Button onClick={() => setIsAddEmployeeOpen(true)} disabled={!user}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Employee
            </Button>
            </div>
      </div>
      
      {renderDashboard()}

    </div>
  );
}
