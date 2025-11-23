import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Truck, Wrench, Battery, Fuel, Key, Settings, Anchor, AlertTriangle } from "lucide-react";
import { Logo } from "@/components/Logo";

const services = [
  {
    id: "emergency-towing",
    name: "Emergency Towing",
    icon: Truck,
    description: "Professional towing service available 24/7 to transport your vehicle safely to your preferred destination.",
    features: ["24/7 Availability", "Flatbed & Wheel-Lift Options", "Long Distance Towing", "Secure Vehicle Transport"],
    price: "Starting at $75"
  },
  {
    id: "flat-tire-assistance",
    name: "Flat Tire Assistance",
    icon: Settings,
    description: "Quick tire repair or replacement service to get you back on the road safely.",
    features: ["Tire Change Service", "Spare Tire Installation", "Tire Repair", "Pressure Check"],
    price: "Starting at $50"
  },
  {
    id: "battery-jump-start",
    name: "Battery Jump Start",
    icon: Battery,
    description: "Fast battery jump start service to revive your dead battery and get your vehicle running.",
    features: ["Quick Jump Start", "Battery Testing", "Battery Replacement", "Charging System Check"],
    price: "Starting at $40"
  },
  {
    id: "fuel-delivery",
    name: "Fuel Delivery",
    icon: Fuel,
    description: "Emergency fuel delivery when you run out of gas on the road.",
    features: ["Quick Fuel Delivery", "Multiple Fuel Types", "Emergency Service", "Convenient Payment"],
    price: "Starting at $35 + fuel"
  },
  {
    id: "lockout-service",
    name: "Lockout Service",
    icon: Key,
    description: "Professional lockout assistance to help you regain access to your locked vehicle.",
    features: ["Non-Destructive Entry", "All Vehicle Types", "Key Extraction", "Fast Response"],
    price: "Starting at $55"
  },
  {
    id: "minor-repairs",
    name: "Minor Repairs",
    icon: Wrench,
    description: "On-site mechanical repairs for minor issues to get you moving again.",
    features: ["Belt Replacement", "Hose Repairs", "Fluid Top-Up", "Basic Diagnostics"],
    price: "Starting at $60"
  },
  {
    id: "winch-out-service",
    name: "Winch Out Service",
    icon: Anchor,
    description: "Vehicle recovery service for cars stuck in mud, snow, or ditches.",
    features: ["Heavy-Duty Winching", "Off-Road Recovery", "Ditch Extraction", "Safe Recovery"],
    price: "Starting at $85"
  },
  {
    id: "accident-recovery",
    name: "Accident Recovery",
    icon: AlertTriangle,
    description: "Post-accident assistance including vehicle recovery and towing to repair facilities.",
    features: ["Accident Scene Cleanup", "Vehicle Recovery", "Insurance Coordination", "24/7 Emergency Response"],
    price: "Custom Quote"
  }
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo />
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive roadside assistance solutions available 24/7
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group p-8 rounded-2xl border-2 border-border bg-card hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/20 cursor-pointer"
                onClick={() => navigate(`/services/${service.id}`)}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{service.name}</h2>
                    <p className="text-primary font-semibold">{service.price}</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className="w-full mt-6" variant="outline">
                  Learn More
                </Button>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16 p-8 rounded-2xl border border-border bg-card/50">
          <h2 className="text-2xl font-bold mb-4">Need Immediate Assistance?</h2>
          <p className="text-muted-foreground mb-6">Our team is available 24/7 to help you</p>
          <Button size="lg" className="shadow-glow-primary" onClick={() => navigate("/role-selection")}>
            Request Service Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Services;
