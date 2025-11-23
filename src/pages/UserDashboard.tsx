import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Clock, AlertCircle, User, LogOut, MessageSquare, CheckCircle, Bot } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState<string>("");
  const [serviceType, setServiceType] = useState<string>("");
  const [vehicleType, setVehicleType] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [user, setUser] = useState<any>(null);
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        },
        () => setLocation("Location access denied")
      );
    }

    loadRequests();
    const interval = setInterval(loadRequests, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadRequests = () => {
    const allRequests = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('request_')) {
        const request = JSON.parse(localStorage.getItem(key) || '{}');
        allRequests.push({
          id: request.id,
          serviceType: request.serviceType,
          location: request.location,
          status: request.status,
          timestamp: request.timestamp,
          amount: request.amount,
          paid: request.paid,
          date: new Date(request.timestamp).toLocaleDateString()
        });
      }
    }
    allRequests.sort((a, b) => b.id - a.id);
    setRequests(allRequests);
  };

  const handleRequest = () => {
    if (!serviceType || !vehicleType || !description) {
      toast.error("Please select service type, vehicle type and add description");
      return;
    }
    
    const requestData = {
      id: Date.now(),
      serviceType,
      vehicleType,
      description,
      location,
      status: 'pending',
      timestamp: new Date().toISOString(),
      mechanic: null,
      userId: user?.id
    };
    
    localStorage.setItem('currentRequest', JSON.stringify(requestData));
    localStorage.setItem(`request_${requestData.id}`, JSON.stringify(requestData));
    toast.success("Assistance request submitted! Finding nearest mechanic...");
    
    setTimeout(() => {
      const mechanics = [
        { id: 1, name: 'John Smith', rating: 4.9, license: 'MC-12345', phone: '+1 (555) 123-4567', lat: 40.7580, lng: -73.9855 },
        { id: 2, name: 'Sarah Johnson', rating: 4.8, license: 'MC-67890', phone: '+1 (555) 234-5678', lat: 40.7489, lng: -73.9680 },
        { id: 3, name: 'Mike Davis', rating: 4.7, license: 'MC-11223', phone: '+1 (555) 345-6789', lat: 40.7614, lng: -73.9776 }
      ];
      
      const assignedMechanic = mechanics[Math.floor(Math.random() * mechanics.length)];
      requestData.mechanic = assignedMechanic;
      requestData.status = 'assigned';
      localStorage.setItem('currentRequest', JSON.stringify(requestData));
      localStorage.setItem(`request_${requestData.id}`, JSON.stringify(requestData));
      loadRequests();
      navigate("/user/tracking");
    }, 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border p-4 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/user/profile")}>
            <User className="h-5 w-5" />
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto p-6 max-w-6xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Welcome, {user?.name || 'User'}</h1>
          <p className="text-muted-foreground">Request roadside assistance</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-lg border border-border bg-card shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Request Assistance
              </h2>
              <div className="space-y-4">
                <div>
                  <Label>Service Type</Label>
                  <Select value={serviceType} onValueChange={setServiceType}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="towing">Emergency Towing</SelectItem>
                      <SelectItem value="tire">Flat Tire Assistance</SelectItem>
                      <SelectItem value="battery">Battery Jump Start</SelectItem>
                      <SelectItem value="fuel">Fuel Delivery</SelectItem>
                      <SelectItem value="lockout">Lockout Service</SelectItem>
                      <SelectItem value="repair">Minor Repairs</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Vehicle Type</Label>
                  <Select value={vehicleType} onValueChange={setVehicleType}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select vehicle type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="two-wheeler">Two Wheeler</SelectItem>
                      <SelectItem value="three-wheeler">Three Wheeler</SelectItem>
                      <SelectItem value="four-wheeler">Four Wheeler</SelectItem>
                      <SelectItem value="cranes">Cranes</SelectItem>
                      <SelectItem value="truck">Truck</SelectItem>
                      <SelectItem value="tractor">Tractor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Your Location</Label>
                  <div className="flex items-center gap-2 p-3 rounded-lg border border-border bg-card/50">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="text-sm">{location || "Getting location..."}</span>
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <Input 
                    placeholder="Describe your issue..." 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="h-12"
                  />
                </div>

                <Button className="w-full h-12 text-lg" onClick={handleRequest}>
                  Request Assistance Now
                </Button>
              </div>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Recent Requests</h2>
              {requests.length > 0 ? (
                <div className="space-y-3">
                  {requests.map((req) => {
                    const requestData = localStorage.getItem(`request_${req.id}`);
                    const fullRequest = requestData ? JSON.parse(requestData) : req;
                    const isCompleted = fullRequest.status === 'completed';
                    const needsPayment = isCompleted && fullRequest.amount && !fullRequest.paid;
                    
                    return (
                      <div key={req.id} className="p-4 rounded-lg border border-border bg-card/50">
                        <div className="flex justify-between items-center mb-2">
                          <div>
                            <h3 className="font-semibold">{req.serviceType || req.service}</h3>
                            <p className="text-sm text-gray-600">{req.location} • {req.date}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            isCompleted ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {isCompleted ? 'Completed' : req.status}
                          </span>
                        </div>
                        {needsPayment && (
                          <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
                            <div>
                              <p className="text-sm text-gray-600">Amount Due:</p>
                              <p className="text-xl font-bold text-primary">₹{fullRequest.amount.toFixed(2)}</p>
                            </div>
                            <Button onClick={() => navigate(`/user/payment/${req.id}`)}>
                              Pay Now
                            </Button>
                          </div>
                        )}
                        {isCompleted && fullRequest.paid && (
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <p className="text-sm text-green-600 flex items-center gap-2">
                              <CheckCircle className="h-4 w-4" />
                              Paid: ₹{fullRequest.amount.toFixed(2)}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground">No recent assistance requests</p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-lg border border-border bg-card shadow-sm cursor-pointer hover:border-primary hover:shadow-md transition-all" onClick={() => navigate("/user/support")}>
              <MessageSquare className="h-10 w-10 text-primary mb-3" />
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground mb-4">Get help anytime</p>
              <Button variant="outline" className="w-full">Contact Support</Button>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card shadow-sm cursor-pointer hover:border-primary hover:shadow-md transition-all" onClick={() => navigate("/user/tracking")}>
              <Clock className="h-10 w-10 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Quick Response</h3>
              <p className="text-sm text-muted-foreground mb-4">Track your request</p>
              <Button variant="outline" className="w-full">View Tracking</Button>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card shadow-sm">
              <Phone className="h-10 w-10 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Emergency Hotline</h3>
              <p className="text-2xl font-bold text-primary">1-800-AUTO-AID</p>
            </div>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => navigate("/live-chat")}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center z-50"
      >
        <Bot className="h-6 w-6 text-white" />
      </button>
    </div>
  );
};

export default UserDashboard;
