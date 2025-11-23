import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User as UserIcon, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";

const Chatbot = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: "bot", content: "Hello! I'm AutoAid Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/user/login');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: "user", content: input }]);
    
    setTimeout(() => {
      const botResponse = getBotResponse(input.toLowerCase());
      setMessages(prev => [...prev, { role: "bot", content: botResponse }]);
    }, 500);

    setInput("");
  };

  const getBotResponse = (query: string) => {
    if (query.includes("service") || query.includes("help")) {
      return "We offer Emergency Towing, Flat Tire Assistance, Battery Jump Start, Fuel Delivery, Lockout Service, and Minor Repairs. Which service do you need?";
    } else if (query.includes("request") || query.includes("book")) {
      return "To request assistance, go to your dashboard and fill out the service request form with your vehicle type, service needed, and description.";
    } else if (query.includes("payment") || query.includes("pay")) {
      return "Once your service is completed, you'll receive a payment notification. You can pay using various methods including cards and UPI.";
    } else if (query.includes("track")) {
      return "You can track your mechanic in real-time from the tracking page. You'll see their location, ETA, and contact details.";
    } else if (query.includes("price") || query.includes("cost")) {
      return "Service costs vary based on the type of service and vehicle. The final amount will be determined by the admin after service completion.";
    } else {
      return "I can help you with service requests, tracking, payments, and general inquiries. What would you like to know?";
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <header className="border-b bg-white/80 backdrop-blur-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/user/dashboard")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Logo />
        </div>
        <h1 className="text-xl font-bold">AutoAid Assistant</h1>
      </header>

      <div className="container mx-auto max-w-4xl p-4 h-[calc(100vh-140px)] flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "bot" && (
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Bot className="h-5 w-5 text-white" />
                </div>
              )}
              <div className={`max-w-[70%] p-4 rounded-2xl ${
                msg.role === "user" 
                  ? "bg-primary text-white" 
                  : "bg-white border shadow-sm"
              }`}>
                <p>{msg.content}</p>
              </div>
              {msg.role === "user" && (
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <UserIcon className="h-5 w-5 text-gray-600" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            className="h-12"
          />
          <Button onClick={handleSend} size="icon" className="h-12 w-12">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
