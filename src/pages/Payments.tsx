import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Download, TrendingUp, TrendingDown } from "lucide-react";

interface Transaction {
  id: string;
  transactionId: string;
  date: string;
  customerName: string;
  amount: string;
  status: "completed" | "pending" | "refunded";
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    transactionId: "#A2B4C6D8",
    date: "2023-10-27",
    customerName: "Jane Cooper",
    amount: "$125.00",
    status: "completed",
  },
  {
    id: "2",
    transactionId: "#E9F0G1H2",
    date: "2023-10-27",
    customerName: "Wade Warren",
    amount: "$89.99",
    status: "refunded",
  },
  {
    id: "3",
    transactionId: "#T3J4K5L6",
    date: "2023-10-26",
    customerName: "Esther Howard",
    amount: "$250.75",
    status: "pending",
  },
  {
    id: "4",
    transactionId: "#M7N8O9P0",
    date: "2023-10-25",
    customerName: "Cameron Williamson",
    amount: "$150.00",
    status: "completed",
  },
  {
    id: "5",
    transactionId: "#Q1R2S3T4",
    date: "2023-10-24",
    customerName: "Brooklyn Simmons",
    amount: "$55.20",
    status: "completed",
  },
];

const Payments = () => {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-4xl font-bold text-foreground">Payments Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button className="gap-2 shadow-glow-primary">Initiate Withdrawal</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <Card className="border-border bg-card p-6">
          <div className="mb-2 text-sm font-medium text-muted-foreground">
            Today's Revenue
          </div>
          <div className="mb-2 text-3xl font-bold text-foreground">$1,450.75</div>
          <div className="flex items-center gap-1 text-sm text-success">
            <TrendingUp className="h-4 w-4" />
            <span>+5.2% vs yesterday</span>
          </div>
        </Card>

        <Card className="border-border bg-card p-6">
          <div className="mb-2 text-sm font-medium text-muted-foreground">
            Withdrawals (This Month)
          </div>
          <div className="mb-2 text-3xl font-bold text-foreground">$8,200.00</div>
          <div className="flex items-center gap-1 text-sm text-success">
            <TrendingUp className="h-4 w-4" />
            <span>+1.8% vs last month</span>
          </div>
        </Card>

        <Card className="border-border bg-card p-6">
          <div className="mb-2 text-sm font-medium text-muted-foreground">
            Pending Refunds
          </div>
          <div className="mb-2 text-3xl font-bold text-foreground">$125.50</div>
          <div className="flex items-center gap-1 text-sm text-destructive">
            <TrendingUp className="h-4 w-4" />
            <span>+10.0% vs yesterday</span>
          </div>
        </Card>

        <Card className="border-border bg-card p-6">
          <div className="mb-2 text-sm font-medium text-muted-foreground">
            Net Profit (Today)
          </div>
          <div className="mb-2 text-3xl font-bold text-foreground">$980.25</div>
          <div className="flex items-center gap-1 text-sm text-success">
            <TrendingUp className="h-4 w-4" />
            <span>+4.1% vs yesterday</span>
          </div>
        </Card>
      </div>

      {/* Revenue Overview Chart */}
      <Card className="mb-8 border-border bg-card p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground">Revenue Overview</h2>
          <p className="text-3xl font-bold text-foreground mt-2">
            $9,860 <span className="text-sm text-muted-foreground font-normal">Last 7 Days</span>
          </p>
        </div>

        {/* Area Chart */}
        <div className="relative h-64">
          <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Area fill */}
            <path
              d="M 0,150 L 100,120 L 200,100 L 300,130 L 400,80 L 500,50 L 600,90 L 700,40 L 800,60 L 800,200 L 0,200 Z"
              fill="url(#areaGradient)"
            />
            
            {/* Line */}
            <path
              d="M 0,150 L 100,120 L 200,100 L 300,130 L 400,80 L 500,50 L 600,90 L 700,40 L 800,60"
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth="3"
              className="drop-shadow-glow-accent"
            />
          </svg>
          
          <div className="absolute inset-x-0 bottom-0 flex justify-around text-xs text-muted-foreground">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>
      </Card>

      {/* Transaction History */}
      <Card className="border-border bg-card">
        <div className="border-b border-border p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Transaction History</h2>
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by ID or name..."
                className="pl-10 bg-secondary border-border"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Transaction ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Customer Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-foreground">
                    {transaction.transactionId}
                  </td>
                  <td className="px-6 py-4 text-foreground">{transaction.date}</td>
                  <td className="px-6 py-4 text-foreground">{transaction.customerName}</td>
                  <td className="px-6 py-4 font-semibold text-foreground">
                    {transaction.amount}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        transaction.status === "completed"
                          ? "success"
                          : transaction.status === "pending"
                          ? "warning"
                          : "destructive"
                      }
                    >
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-border px-6 py-4">
          <div className="text-sm text-muted-foreground">Showing 1 to 5 of 20 entries</div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Payments;
