import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Star, MapPin, User, Phone, LogOut, Wrench } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const MechanicDashboard = () => {
  const navigate = useNavigate();
  const [mechanic, setMechanic] = useState<any>(null);
  const [availableRequests] = useState([
    { id: 1, service: 'Battery Jump Start', location: 'Downtown, 2.3 km away', user: 'John Doe', time: '5 mins ago' },
    { id: 2, service: 'Flat Tire', location: 'Highway 101, 4.1 km away', user: 'Sarah Smith', time: '12 mins ago' },
    { id: 3, service: 'Fuel Delivery', location: 'Main Street, 1.8 km away', user: 'Mike Johnson', time: '18 mins ago' }
  ]);
  const [activeJobs] = useState([
    { id: 101, service: 'Emergency Towing', location: 'Park Avenue', user: 'Emma Wilson', status: 'En Route', eta: '15 mins' }
  ]);
  const stats = { completed: 12, pending: 3, earnings: 8500, rating: 4.8 };

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setMechanic(JSON.parse(userData));
  }, []);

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
          <Button variant="ghost" size="icon" onClick={() => navigate("/mechanic/profile")}>
            <User className="h-5 w-5" />
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto p-6 max-w-5xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Welcome, {mechanic?.name || 'Mechanic'}</h1>
          <p className="text-muted-foreground">Mechanic Dashboard</p>
        </div>

        <div className="grid gap-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg border border-border bg-card">
              <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
              <h3 className="font-semibold">Completed</h3>
              <p className="text-2xl font-bold">{stats.completed}</p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card">
              <Clock className="h-8 w-8 text-accent mb-2" />
              <h3 className="font-semibold">Pending</h3>
              <p className="text-2xl font-bold">{stats.pending}</p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card">
              <span className="text-2xl mb-2 block">₹</span>
              <h3 className="font-semibold">Earnings</h3>
              <p className="text-2xl font-bold">₹{stats.earnings}</p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card">
              <Star className="h-8 w-8 text-yellow-500 mb-2" />
              <h3 className="font-semibold">Rating</h3>
              <p className="text-2xl font-bold">{stats.rating} ⭐</p>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Wrench className="h-5 w-5 text-primary" />
              Available Requests
            </h2>
            <div className="space-y-3">
              {availableRequests.map((request) => (
                <div key={request.id} className="p-4 rounded-lg border border-border bg-card/50 hover:bg-card transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{request.service}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-4 w-4" />
                        {request.location}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">{request.time}</span>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <p className="text-sm flex items-center gap-1">
                      <User className="h-4 w-4 text-muted-foreground" />
                      {request.user}
                    </p>
                    <Button size="sm" className="shadow-glow-primary">Accept Job</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl border-2 border-primary/20 bg-card">
            <h2 className="text-xl font-semibold mb-4">Active Jobs</h2>
            <div className="space-y-3">
              {activeJobs.map((job) => (
                <div key={job.id} className="p-4 rounded-lg border border-border bg-primary/5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{job.service}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </p>
                      <p className="text-sm flex items-center gap-1 mt-1">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {job.user}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {job.status}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Phone className="mr-2 h-4 w-4" /> Call User
                    </Button>
                    <Button size="sm" className="flex-1">Complete Job</Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">ETA: {job.eta}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicDashboard;
