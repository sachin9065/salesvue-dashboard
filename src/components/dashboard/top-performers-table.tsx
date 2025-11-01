import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "../ui/progress";

type TopPerformer = {
    name: string;
    totalRevenue: number;
}

type TopPerformersTableProps = {
    products: TopPerformer[];
    regions: TopPerformer[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

const PerformersTable = ({ data }: { data: TopPerformer[] }) => {
    const maxRevenue = Math.max(...data.map(item => item.totalRevenue));
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[200px]">Name</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead className="w-[200px] text-right">Contribution</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item) => (
                    <TableRow key={item.name}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>{formatCurrency(item.totalRevenue)}</TableCell>
                        <TableCell className="text-right">
                           <div className="flex items-center gap-2 justify-end">
                                <span className="text-muted-foreground text-xs w-10">{((item.totalRevenue / maxRevenue) * 100).toFixed(0)}%</span>
                                <Progress value={(item.totalRevenue / maxRevenue) * 100} className="h-2 w-24" />
                           </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}


export function TopPerformersTable({ products, regions }: TopPerformersTableProps) {
    return (
        <Tabs defaultValue="products">
            <TabsList className="grid w-full grid-cols-2 md:w-96">
                <TabsTrigger value="products">Top Products</TabsTrigger>
                <TabsTrigger value="regions">Top Regions</TabsTrigger>
            </TabsList>
            <TabsContent value="products">
                <PerformersTable data={products} />
            </TabsContent>
            <TabsContent value="regions">
                <PerformersTable data={regions} />
            </TabsContent>
        </Tabs>
    );
}
