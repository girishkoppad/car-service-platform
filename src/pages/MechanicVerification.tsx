import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, FileText, Check, X, Flag } from "lucide-react";

interface Mechanic {
  id: string;
  name: string;
  mechanicId: string;
  location: string;
  dateSubmitted: string;
  status: "pending" | "approved" | "rejected";
  avatar: string;
}

const mockMechanics: Mechanic[] = [
  {
    id: "1",
    name: "John Doe",
    mechanicId: "MCH-1023",
    location: "New York, NY",
    dateSubmitted: "2023-10-26",
    status: "pending",
    avatar: "JD",
  },
  {
    id: "2",
    name: "Mike Ross",
    mechanicId: "MCH-1021",
    location: "Los Angeles, CA",
    dateSubmitted: "2023-10-25",
    status: "approved",
    avatar: "MR",
  },
  {
    id: "3",
    name: "Harvey Specter",
    mechanicId: "MCH-1019",
    location: "Chicago, IL",
    dateSubmitted: "2023-10-24",
    status: "rejected",
    avatar: "HS",
  },
  {
    id: "4",
    name: "Jessica Pearson",
    mechanicId: "MCH-1015",
    location: "Houston, TX",
    dateSubmitted: "2023-10-23",
    status: "pending",
    avatar: "JP",
  },
];

const MechanicVerification = () => {
  const [activeTab, setActiveTab] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "all" as const, label: "All", count: 12 },
    { id: "pending" as const, label: "Pending", count: 4 },
    { id: "approved" as const, label: "Approved", count: 6 },
    { id: "rejected" as const, label: "Rejected", count: 2 },
  ];

  const filteredMechanics = mockMechanics.filter(
    (mechanic) => activeTab === "all" || mechanic.status === activeTab
  );

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "approved":
        return "success";
      case "rejected":
        return "destructive";
      case "pending":
        return "warning";
      default:
        return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-4xl font-bold text-foreground">Mechanic Verification</h1>
        <div className="relative w-96">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, location, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 bg-secondary border-border h-12"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            variant={activeTab === tab.id ? "default" : "outline"}
            className={activeTab === tab.id ? "shadow-glow-primary" : ""}
          >
            {tab.label}
            <Badge variant="secondary" className="ml-2">
              {tab.count}
            </Badge>
          </Button>
        ))}
      </div>

      {/* Table */}
      <Card className="border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input type="checkbox" className="rounded border-border" />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Mechanic
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Date Submitted
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredMechanics.map((mechanic) => (
                <tr key={mechanic.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-border" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {mechanic.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-foreground">{mechanic.name}</div>
                        <div className="text-sm text-muted-foreground">
                          ID: {mechanic.mechanicId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-foreground">{mechanic.location}</td>
                  <td className="px-6 py-4 text-foreground">{mechanic.dateSubmitted}</td>
                  <td className="px-6 py-4">
                    <Badge variant={getStatusVariant(mechanic.status)}>
                      {mechanic.status.charAt(0).toUpperCase() + mechanic.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" title="View Documents">
                        <FileText className="h-4 w-4 text-primary" />
                      </Button>
                      {mechanic.status === "pending" && (
                        <>
                          <Button variant="ghost" size="icon" title="Approve">
                            <Check className="h-4 w-4 text-success" />
                          </Button>
                          <Button variant="ghost" size="icon" title="Reject">
                            <X className="h-4 w-4 text-destructive" />
                          </Button>
                        </>
                      )}
                      <Button variant="ghost" size="icon" title="Flag">
                        <Flag className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default MechanicVerification;
