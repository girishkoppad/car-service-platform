import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MessageSquare, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

const UserSupport = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Support ticket submitted! We'll respond within 24 hours.");
    navigate("/user/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border p-4 flex items-center justify-between">
        <Logo />
        <Button variant="outline" onClick={() => navigate("/user/dashboard")}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Button>
      </header>

      <div className="container mx-auto p-6 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">24/7 Customer Support</h1>
          <p className="text-xl text-muted-foreground">We're here to help you anytime</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 rounded-xl border border-border bg-card text-center">
            <Phone className="h-10 w-10 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Call Us</h3>
            <p className="text-2xl font-bold text-primary mb-1">1-800-AUTO-AID</p>
            <p className="text-sm text-muted-foreground">Available 24/7</p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card text-center">
            <Mail className="h-10 w-10 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Email Us</h3>
            <p className="text-lg text-primary mb-1">support@autoaid.com</p>
            <p className="text-sm text-muted-foreground">Response in 24 hours</p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card text-center">
            <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Live Chat</h3>
            <Button className="mt-2">Start Chat</Button>
          </div>
        </div>

        <div className="p-8 rounded-2xl border-2 border-border bg-card">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Submit a Support Ticket</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="What do you need help with?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="h-12"
              />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Describe your issue in detail..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[150px]"
              />
            </div>

            <Button type="submit" className="w-full h-12 text-lg shadow-glow-primary">
              Submit Ticket
            </Button>
          </form>
        </div>

        <div className="mt-8 p-6 rounded-xl border border-border bg-card/50">
          <h3 className="font-semibold mb-4">Frequently Asked Questions</h3>
          <div className="space-y-3">
            <details className="p-3 rounded-lg border border-border cursor-pointer">
              <summary className="font-medium">How long does it take for a mechanic to arrive?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Average response time is 15-20 minutes depending on your location.</p>
            </details>
            <details className="p-3 rounded-lg border border-border cursor-pointer">
              <summary className="font-medium">What payment methods do you accept?</summary>
              <p className="mt-2 text-sm text-muted-foreground">We accept all major credit cards, debit cards, and digital wallets.</p>
            </details>
            <details className="p-3 rounded-lg border border-border cursor-pointer">
              <summary className="font-medium">Can I cancel a request?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Yes, you can cancel before the mechanic arrives. No cancellation fee.</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSupport;
