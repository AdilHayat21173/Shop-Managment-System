import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <Card>
        <CardHeader><CardTitle>Coming in Week 2</CardTitle></CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Real sales and stock data will appear here once the database modules are built.
        </CardContent>
      </Card>
    </div>
  );
}