import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, Clock, DollarSign, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";

const serviceDetails: Record<string, any> = {
  "emergency-towing": {
    name: "Emergency Towing",
    tagline: "Safe and reliable vehicle transport when you need it most",
    description: "Our professional towing service operates 24/7 to ensure your vehicle is transported safely to your preferred destination. Whether you've broken down on the highway or need your car moved to a repair shop, our experienced drivers and modern equipment guarantee secure transport.",
    price: "Starting at $75",
    responseTime: "15-25 minutes",
    details: [
      "Flatbed towing for luxury and specialty vehicles",
      "Wheel-lift towing for standard vehicles",
      "Long-distance towing available",
      "Motorcycle towing with specialized equipment",
      "Insurance claim assistance",
      "GPS tracking during transport"
    ],
    process: [
      "Call or request service through the app",
      "Provide your location and destination",
      "Receive estimated arrival time",
      "Driver arrives and secures your vehicle",
      "Safe transport to your destination",
      "Payment and service completion"
    ]
  },
  "flat-tire-assistance": {
    name: "Flat Tire Assistance",
    tagline: "Get back on the road quickly with professional tire service",
    description: "Flat tire? No problem. Our mechanics come to you with the tools and expertise to change your tire or install your spare quickly and safely. We can also transport your vehicle to a tire shop if needed.",
    price: "Starting at $50",
    responseTime: "10-20 minutes",
    details: [
      "Spare tire installation",
      "Tire pressure check and adjustment",
      "Lug nut tightening to specifications",
      "Visual inspection of other tires",
      "Tire repair for minor punctures",
      "Recommendations for tire replacement"
    ],
    process: [
      "Request tire assistance",
      "Mechanic arrives with necessary tools",
      "Vehicle is safely lifted",
      "Damaged tire is removed",
      "Spare tire or repaired tire installed",
      "Safety check completed"
    ]
  },
  "battery-jump-start": {
    name: "Battery Jump Start",
    tagline: "Revive your dead battery and get moving again",
    description: "Dead battery? Our technicians provide fast jump start services to get your vehicle running. We also test your battery and charging system to identify potential issues before they leave you stranded again.",
    price: "Starting at $40",
    responseTime: "10-15 minutes",
    details: [
      "Professional jump start service",
      "Battery voltage testing",
      "Alternator output check",
      "Terminal cleaning and inspection",
      "Battery replacement available",
      "Preventive maintenance advice"
    ],
    process: [
      "Request jump start service",
      "Technician arrives with equipment",
      "Battery terminals inspected",
      "Jump start performed safely",
      "System tested for proper charging",
      "Recommendations provided"
    ]
  },
  "fuel-delivery": {
    name: "Fuel Delivery",
    tagline: "Emergency fuel when you need it most",
    description: "Ran out of gas? We deliver fuel directly to your location so you can continue your journey. Our service includes enough fuel to get you to the nearest gas station safely.",
    price: "Starting at $35 + fuel cost",
    responseTime: "15-25 minutes",
    details: [
      "Multiple fuel types available (Regular, Premium, Diesel)",
      "Typically 2-3 gallons delivered",
      "Safe fuel handling procedures",
      "Payment for fuel and service",
      "Available in most service areas",
      "Eco-friendly fuel containers"
    ],
    process: [
      "Request fuel delivery",
      "Specify fuel type needed",
      "Driver arrives with fuel",
      "Fuel safely added to tank",
      "Vehicle started and tested",
      "Payment processed"
    ]
  },
  "lockout-service": {
    name: "Lockout Service",
    tagline: "Professional lockout assistance without damage",
    description: "Locked out of your vehicle? Our trained technicians use specialized tools to unlock your vehicle without causing damage. We handle all makes and models with care and professionalism.",
    price: "Starting at $55",
    responseTime: "15-30 minutes",
    details: [
      "Non-destructive entry methods",
      "All vehicle makes and models",
      "Trunk lockout service",
      "Key extraction from ignition",
      "Transponder key programming available",
      "Emergency lockout service 24/7"
    ],
    process: [
      "Request lockout service",
      "Verify vehicle ownership",
      "Technician arrives with tools",
      "Vehicle unlocked safely",
      "Keys retrieved or access restored",
      "Service completed"
    ]
  },
  "minor-repairs": {
    name: "Minor Repairs",
    tagline: "On-site mechanical fixes to get you moving",
    description: "Some issues can be fixed right where you are. Our mobile mechanics handle minor repairs on-site, saving you the cost and hassle of towing. From belt replacements to fluid top-ups, we've got you covered.",
    price: "Starting at $60",
    responseTime: "20-35 minutes",
    details: [
      "Belt and hose replacement",
      "Fluid top-ups (oil, coolant, brake fluid)",
      "Fuse replacement",
      "Basic diagnostics",
      "Minor electrical repairs",
      "Recommendations for further service"
    ],
    process: [
      "Describe the issue",
      "Mechanic arrives with tools and parts",
      "Problem diagnosed",
      "Repair performed on-site",
      "Vehicle tested",
      "Service completed and documented"
    ]
  },
  "winch-out-service": {
    name: "Winch Out Service",
    tagline: "Vehicle recovery from difficult situations",
    description: "Stuck in mud, snow, or a ditch? Our heavy-duty winch service safely recovers your vehicle from challenging situations. Our experienced operators ensure your vehicle is extracted without additional damage.",
    price: "Starting at $85",
    responseTime: "20-40 minutes",
    details: [
      "Heavy-duty winching equipment",
      "Off-road recovery specialists",
      "Ditch and embankment extraction",
      "Snow and mud recovery",
      "Multiple anchor point options",
      "Damage prevention techniques"
    ],
    process: [
      "Assess the situation",
      "Recovery specialist arrives",
      "Vehicle and terrain evaluated",
      "Winch points secured",
      "Vehicle safely extracted",
      "Inspection for damage"
    ]
  },
  "accident-recovery": {
    name: "Accident Recovery",
    tagline: "Comprehensive post-accident assistance",
    description: "After an accident, you need reliable help. We provide complete accident recovery services including vehicle removal, debris cleanup, and coordination with insurance companies. Our priority is your safety and peace of mind.",
    price: "Custom Quote",
    responseTime: "Emergency response",
    details: [
      "24/7 accident response",
      "Vehicle recovery and towing",
      "Accident scene cleanup",
      "Insurance documentation assistance",
      "Coordination with authorities",
      "Storage facility transport"
    ],
    process: [
      "Emergency call received",
      "Team dispatched immediately",
      "Scene assessment and safety",
      "Vehicle recovery performed",
      "Documentation for insurance",
      "Transport to designated location"
    ]
  }
};

const ServiceDetail = () => {
  const navigate = useNavigate();
  const { serviceId } = useParams();
  const service = serviceId ? serviceDetails[serviceId] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <Button onClick={() => navigate("/services")}>Back to Services</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo />
          <Button variant="outline" onClick={() => navigate("/services")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {service.name}
          </h1>
          <p className="text-2xl text-muted-foreground mb-8">{service.tagline}</p>
          
          <div className="flex flex-wrap gap-6 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
              <DollarSign className="h-5 w-5 text-primary" />
              <span className="font-semibold">{service.price}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
              <Clock className="h-5 w-5 text-primary" />
              <span className="font-semibold">Avg. {service.responseTime}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
              <Phone className="h-5 w-5 text-primary" />
              <span className="font-semibold">24/7 Available</span>
            </div>
          </div>

          <p className="text-lg leading-relaxed text-muted-foreground">
            {service.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-xl border border-border bg-card">
            <h2 className="text-2xl font-bold mb-6">What's Included</h2>
            <div className="space-y-3">
              {service.details.map((detail: string, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card">
            <h2 className="text-2xl font-bold mb-6">How It Works</h2>
            <div className="space-y-4">
              {service.process.map((step: string, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold">
                    {index + 1}
                  </div>
                  <span className="pt-1">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center p-8 rounded-2xl border-2 border-primary bg-gradient-to-br from-primary/5 to-accent/5">
          <h2 className="text-3xl font-bold mb-4">Need This Service?</h2>
          <p className="text-muted-foreground mb-6 text-lg">
            Our team is ready to assist you 24/7
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="shadow-glow-primary" onClick={() => navigate("/role-selection")}>
              Request Service Now
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/services")}>
              View All Services
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
