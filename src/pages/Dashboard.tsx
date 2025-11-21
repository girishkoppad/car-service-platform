import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, TrendingDown, Bell } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Dashboard = () => {
  const stats = [
    { label: "Total Users", value: "12,450", change: "+2.5%", isPositive: true },
    { label: "Total Mechanics", value: "850", change: "+1.2%", isPositive: true },
    { label: "Active Jobs", value: "78", change: "+5.0%", isPositive: true },
    { label: "Completed Jobs (Today)", value: "112", change: "-1.8%", isPositive: false },
  ];

  const serviceRequests = [
    { name: "Towing", value: 35, color: "#3B82F6" },
    { name: "Battery Issue", value: 25, color: "#06B6D4" },
    { name: "Flat Tire", value: 20, color: "#F97316" },
    { name: "Fuel Delivery", value: 15, color: "#EAB308" },
    { name: "Others", value: 5, color: "#8B5CF6" },
  ];

  return (
    <div className="min-h-screen bg-background p-8">
      {/* Search Bar */}
      <div className="mb-8 flex items-center justify-between">
        <div className="relative w-96">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search Jobs, Users..."
            className="pl-12 bg-secondary border-border h-12"
          />
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Avatar>
            <AvatarFallback className="bg-accent text-accent-foreground">AD</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <h1 className="mb-8 text-4xl font-bold text-foreground">Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border bg-card p-6">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              {stat.label}
            </div>
            <div className="mb-2 text-3xl font-bold text-foreground">{stat.value}</div>
            <div
              className={`flex items-center gap-1 text-sm ${
                stat.isPositive ? "text-success" : "text-destructive"
              }`}
            >
              {stat.isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{stat.change}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Revenue Overview */}
      <Card className="mb-8 border-border bg-card p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Revenue Overview</h2>
          <div className="flex gap-2">
            <Button variant="default" size="sm" className="shadow-glow-primary">
              1D
            </Button>
            <Button variant="outline" size="sm">
              7D
            </Button>
            <Button variant="outline" size="sm">
              1M
            </Button>
            <Button variant="outline" size="sm">
              1Y
            </Button>
          </div>
        </div>

        {/* Chart placeholder - would use recharts in production */}
        <div className="relative h-64 rounded-lg bg-gradient-to-b from-primary/5 to-transparent">
          <div className="absolute inset-0 flex items-end justify-around p-4">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className="w-full mx-1 bg-gradient-to-t from-primary/50 to-accent/30 rounded-t-lg"
                style={{ height: `${Math.random() * 80 + 20}%` }}
              />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-0 flex justify-around p-4 text-xs text-muted-foreground">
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

      {/* Bottom Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Live Job Locations */}
        <Card className="border-border bg-card p-6">
          <h2 className="mb-6 text-xl font-bold text-foreground">Live Job Locations</h2>
          <div className="relative h-80 rounded-lg bg-gradient-to-br from-card via-secondary to-card overflow-hidden">
            {/* Map grid background */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                {[...Array(64)].map((_, i) => (
                  <div key={i} className="border border-muted" />
                ))}
              </div>
            </div>
            {/* Location pins */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute h-8 w-8 rounded-full bg-accent shadow-glow-accent animate-pulse"
                style={{
                  left: `${Math.random() * 80 + 10}%`,
                  top: `${Math.random() * 80 + 10}%`,
                  animationDelay: `${i * 0.2}s`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-accent-foreground text-xs">
                  📍
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Service Requests */}
        <Card className="border-border bg-card p-6">
          <h2 className="mb-6 text-xl font-bold text-foreground">Top Service Requests</h2>
          <div className="flex h-80 items-center justify-center">
            {/* Donut chart */}
            <div className="relative h-64 w-64">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                {serviceRequests.map((service, i) => {
                  const total = serviceRequests.reduce((acc, s) => acc + s.value, 0);
                  const startAngle = serviceRequests
                    .slice(0, i)
                    .reduce((acc, s) => acc + (s.value / total) * 360, 0);
                  const angle = (service.value / total) * 360;
                  
                  return (
                    <circle
                      key={service.name}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={service.color}
                      strokeWidth="20"
                      strokeDasharray={`${(angle / 360) * 251.2} 251.2`}
                      strokeDashoffset={-((startAngle / 360) * 251.2)}
                      className="transition-all hover:stroke-[22]"
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">100</div>
                  <div className="text-xs text-muted-foreground">Total</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {serviceRequests.map((service) => (
              <div key={service.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: service.color }}
                  />
                  <span className="text-sm text-foreground">{service.name}</span>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {service.value}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
