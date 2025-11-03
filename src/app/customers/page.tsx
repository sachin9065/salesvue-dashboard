import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Customers</h1>
      <Card>
        <CardHeader>
          <CardTitle>Under Construction</CardTitle>
          <CardDescription>
            The customer management features are still being built. Please check back soon!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is where you will be able to view and manage your customer list, see their purchase history, and more.</p>
        </CardContent>
      </Card>
    </div>
  );
}
