import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Search, Send, Paperclip, Smile } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Ticket {
  id: string;
  ticketNumber: string;
  customer: string;
  issue: string;
  priority: "high" | "medium" | "low";
  sla: string;
  avatar: string;
}

const mockTickets: Ticket[] = [
  {
    id: "1",
    ticketNumber: "#741258",
    customer: "John Doe",
    issue: "Engine Overheating Issue",
    priority: "high",
    sla: "02:30:15",
    avatar: "JD",
  },
  {
    id: "2",
    ticketNumber: "#741257",
    customer: "Jane Smith",
    issue: "Flat Tire on Highway 101",
    priority: "medium",
    sla: "04:15:45",
    avatar: "JS",
  },
  {
    id: "3",
    ticketNumber: "#741256",
    customer: "Alex Johnson",
    issue: "Battery Dead",
    priority: "low",
    sla: "23:55:02",
    avatar: "AJ",
  },
];

const Tickets = () => {
  const [activeTab, setActiveTab] = useState<"open" | "pending" | "resolved">("open");
  const [selectedTicket] = useState(mockTickets[0]);
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Sidebar - Ticket List */}
        <div className="lg:col-span-4">
          <Card className="border-border bg-card">
            {/* Search */}
            <div className="border-b border-border p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search tickets..."
                  className="pl-10 bg-secondary border-border"
                />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border">
              {(["open", "pending", "resolved"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? "border-b-2 border-primary text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Ticket List */}
            <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
              {mockTickets.map((ticket) => (
                <button
                  key={ticket.id}
                  className="w-full p-4 text-left hover:bg-secondary/50 transition-colors"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {ticket.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-foreground text-sm">
                          {ticket.issue}
                        </div>
                        <div className="text-xs text-muted-foreground">{ticket.customer}</div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        ticket.priority === "high"
                          ? "destructive"
                          : ticket.priority === "medium"
                          ? "warning"
                          : "success"
                      }
                      className="text-xs"
                    >
                      {ticket.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Ticket {ticket.ticketNumber}
                    </span>
                    <span className="text-accent font-mono">SLA: {ticket.sla}</span>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Center - Chat */}
        <div className="lg:col-span-5">
          <Card className="border-border bg-card flex flex-col h-[700px]">
            {/* Chat Header */}
            <div className="border-b border-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-foreground">
                    Ticket {selectedTicket.ticketNumber}
                  </h2>
                  <p className="text-sm text-muted-foreground">{selectedTicket.customer}</p>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {/* Support Message */}
              <div className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-secondary">You</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">You</span>
                    <span className="text-xs text-muted-foreground">10:32 AM</span>
                  </div>
                  <div className="rounded-lg bg-secondary p-3 text-sm text-foreground">
                    Hello John, thank you for contacting CAR CARE support. I see you're
                    having an issue with your engine overheating. Can you provide me with
                    more details?
                  </div>
                </div>
              </div>

              {/* Customer Message */}
              <div className="flex gap-3 flex-row-reverse">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {selectedTicket.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-right">
                  <div className="mb-1 flex items-center justify-end gap-2">
                    <span className="text-xs text-muted-foreground">10:34 AM</span>
                    <span className="text-sm font-semibold text-foreground">
                      {selectedTicket.customer}
                    </span>
                  </div>
                  <div className="inline-block rounded-lg bg-primary p-3 text-left text-sm text-primary-foreground">
                    Hi! Yes, I was driving on the freeway and the temperature gauge went all
                    the way to red. I pulled over immediately. There's smoke coming from
                    under the hood.
                  </div>
                </div>
              </div>

              {/* System Message */}
              <div className="text-center">
                <div className="inline-block rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                  A tow truck has been dispatched to your location.
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="border-t border-border p-4">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[60px] resize-none bg-secondary border-border"
                />
                <div className="flex flex-col gap-2">
                  <Button variant="ghost" size="icon">
                    <Smile className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Button size="icon" className="shadow-glow-primary">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Sidebar - Ticket Details */}
        <div className="lg:col-span-3">
          <Card className="border-border bg-card p-6">
            <h3 className="mb-6 text-lg font-bold text-foreground">Ticket Details</h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">Customer:</label>
                <p className="font-semibold text-foreground">{selectedTicket.customer}</p>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Email:</label>
                <p className="font-semibold text-foreground">john.d@example.com</p>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Phone:</label>
                <p className="font-semibold text-foreground">(555) 123-4567</p>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Created:</label>
                <p className="font-semibold text-foreground">Nov 18, 10:30 AM</p>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Source:</label>
                <p className="font-semibold text-foreground">Mobile App</p>
              </div>
            </div>

            <div className="mt-8 rounded-lg bg-accent/10 p-4 text-center">
              <div className="text-sm text-muted-foreground">SLA Status</div>
              <div className="mt-2 text-3xl font-bold text-accent">02:30:15</div>
              <div className="text-xs text-muted-foreground">Time to first response</div>
            </div>

            <div className="mt-6 space-y-2">
              <label className="text-sm font-medium text-foreground">Status</label>
              <Select defaultValue="open">
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mt-4 space-y-2">
              <label className="text-sm font-medium text-foreground">Priority</label>
              <Select defaultValue="high">
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mt-6 space-y-2">
              <Button className="w-full shadow-glow-primary">Resolve Ticket</Button>
              <Button variant="outline" className="w-full">
                Escalate
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
