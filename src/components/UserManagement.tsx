import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, MoreVertical, Bell, Car } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  registrationDate: string;
  status: "active" | "banned" | "inactive";
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Olivia Rhye",
    email: "olivia@email.com",
    avatar: "OR",
    registrationDate: "Jan 15, 2024",
    status: "active",
  },
  {
    id: "2",
    name: "Phoenix Baker",
    email: "phoenix@email.com",
    avatar: "PB",
    registrationDate: "Jan 12, 2024",
    status: "active",
  },
  {
    id: "3",
    name: "Lana Steiner",
    email: "lana@email.com",
    avatar: "LS",
    registrationDate: "Jan 10, 2024",
    status: "banned",
  },
  {
    id: "4",
    name: "Candice Wu",
    email: "candice@email.com",
    avatar: "CW",
    registrationDate: "Jan 8, 2024",
    status: "active",
  },
  {
    id: "5",
    name: "Drew Cano",
    email: "drew@email.com",
    avatar: "DC",
    registrationDate: "Jan 5, 2024",
    status: "inactive",
  },
];

const UserManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "active":
        return "success";
      case "banned":
        return "destructive";
      case "inactive":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Car className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">CAR CARE</span>
          </div>

          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search"
              className="pl-10 bg-secondary border-border"
            />
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
            </Button>
            <Avatar>
              <AvatarImage src="" />
              <AvatarFallback className="bg-accent text-accent-foreground">AD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-foreground">User Management</h1>
          <Button className="gap-2 shadow-glow-primary">
            <Plus className="h-5 w-5" />
            Add New User
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-6 md:grid-cols-3">
          <Card className="border-border bg-card p-6">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              Total Users
            </div>
            <div className="mb-2 text-3xl font-bold text-foreground">1,482</div>
            <div className="flex items-center text-sm text-success">
              <span>↑ 1.5%</span>
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              Active Users
            </div>
            <div className="mb-2 text-3xl font-bold text-foreground">1,209</div>
            <div className="flex items-center text-sm text-success">
              <span>↑ 0.8%</span>
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              Banned Users
            </div>
            <div className="mb-2 text-3xl font-bold text-foreground">56</div>
            <div className="flex items-center text-sm text-destructive">
              <span>↓ 0.2%</span>
            </div>
          </Card>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, vehicle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-secondary border-border h-12"
            />
          </div>
        </div>

        {/* Users Table */}
        <Card className="border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    User Profile
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Registration Date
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
                {mockUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-secondary/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-foreground">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-foreground">
                      {user.registrationDate}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={getStatusVariant(user.status)}>
                        {getStatusLabel(user.status)}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover border-border">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit User</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Ban User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <div className="text-sm text-muted-foreground">
              Showing 1 to 5 of 1,482 results
            </div>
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
      </main>
    </div>
  );
};

export default UserManagement;
