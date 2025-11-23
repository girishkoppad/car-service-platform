import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, User, Phone, Clock, CheckCircle, Navigation, Wrench } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const UserTracking = () => {
  const navigate = useNavigate();
  const [eta, setEta] = useState(18);
  const [request, setRequest] = useState<any>(null);
  const [mechanicDistance, setMechanicDistance] = useState(2.3);

  useEffect(() => {
    // Load current request
    const currentRequest = localStorage.getItem('currentRequest');
    if (currentRequest) {
      setRequest(JSON.parse(currentRequest));
    } else {
      toast.error("No active request found");
      navigate("/user/dashboard");
    }

    // Update ETA and distance
    const interval = setInterval(() => {
      setEta((prev) => {
        if (prev > 0) {
          setMechanicDistance((d) => Math.max(0.1, d - 0.1));
          return prev - 1;
        }
        return 0;
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [navigate]);

  const getServiceIcon = (serviceType: string) => {
    const icons: any = {
      'towing': '🚛',
      'tire': '🔧',
      'battery': '🔋',
      'fuel': '⛽',
      'lockout': '🔑',
      'repair': '🛠️'
    };
    return icons[serviceType] || '🔧';
  };

  const getServiceName = (serviceType: string) => {
    const names: any = {
      'towing': 'Emergency Towing',
      'tire': 'Flat Tire Assistance',
      'battery': 'Battery Jump Start',
      'fuel': 'Fuel Delivery',
      'lockout': 'Lockout Service',
      'repair': 'Minor Repairs'
    };
    return names[serviceType] || serviceType;
  };

  if (!request) return null;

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
          <h1 className="text-4xl font-bold mb-2">Request Tracking</h1>
          <p className="text-xl text-muted-foreground">Your mechanic is on the way</p>
        </div>

        <div className="grid gap-6">
          <div className="p-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Estimated Arrival</h2>
                <p className="text-muted-foreground">Mechanic is en route</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold text-primary">{eta}</div>
                <div className="text-sm text-muted-foreground">minutes</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold">Request Received</p>
                  <p className="text-sm text-muted-foreground">2 minutes ago</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold">Mechanic Assigned</p>
                  <p className="text-sm text-muted-foreground">1 minute ago</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary animate-pulse flex items-center justify-center">
                  <Navigation className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold">En Route</p>
                  <p className="text-sm text-muted-foreground">Currently traveling to your location</p>
                </div>
              </div>

              <div className="flex items-center gap-3 opacity-50">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">Service Complete</p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </div>
            </div>
          </div>

          {request.mechanic && (
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="text-xl font-semibold mb-4">Live Location Map</h3>
              <div className="relative w-full h-64 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-border overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-3 animate-bounce" />
                    <p className="font-semibold">Mechanic Location</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Lat: {request.mechanic.lat.toFixed(4)}, Lng: {request.mechanic.lng.toFixed(4)}
                    </p>
                    <p className="text-sm text-primary font-semibold mt-2">
                      {mechanicDistance.toFixed(1)} miles away
                    </p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                  Live Tracking
                </div>
              </div>
            </div>
          )}

          {request.mechanic && (
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="text-xl font-semibold mb-4">Assigned Mechanic</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <User className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{request.mechanic.name}</h4>
                  <p className="text-sm text-muted-foreground">Certified Mechanic • {request.mechanic.rating} ⭐</p>
                  <p className="text-sm text-muted-foreground">License: {request.mechanic.license}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Contact Mechanic</p>
                    <p className="font-semibold">{request.mechanic.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Mechanic Location</p>
                    <p className="font-semibold">{request.mechanic.lat.toFixed(4)}, {request.mechanic.lng.toFixed(4)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border">
                  <Navigation className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Distance</p>
                    <p className="font-semibold">{mechanicDistance.toFixed(1)} miles away</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="p-6 rounded-xl border border-border bg-card">
            <h3 className="text-xl font-semibold mb-4">Your Request</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Service Type:</span>
                <span className="font-semibold flex items-center gap-2">
                  <span className="text-2xl">{getServiceIcon(request.serviceType)}</span>
                  {getServiceName(request.serviceType)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Description:</span>
                <span className="font-semibold text-right max-w-[200px]">{request.description}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Your Location:</span>
                <span className="font-semibold text-right text-sm">{request.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Request ID:</span>
                <span className="font-semibold">#{request.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {request.status === 'assigned' ? 'In Progress' : 'Pending'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button variant="outline" className="flex-1 h-12" onClick={() => navigate("/user/support")}>
              <Phone className="mr-2 h-4 w-4" /> Contact Support
            </Button>
            <Button 
              variant="destructive" 
              className="flex-1 h-12"
              onClick={() => {
                localStorage.removeItem('currentRequest');
                toast.success("Request cancelled");
                navigate("/user/dashboard");
              }}
            >
              Cancel Request
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserTracking;
