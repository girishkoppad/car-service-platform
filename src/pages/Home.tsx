import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Wrench, Clock, ArrowRight, CheckCircle, Zap, Award, HeadphonesIcon, Car, UserRound, Flame } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { UniverseBackground } from "@/components/UniverseBackground";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950/30 to-slate-950 relative">
      <UniverseBackground />
      {/* Header */}
      <header className="border-b border-transparent backdrop-blur-xl sticky top-0 z-50 relative shadow-2xl shadow-purple-500/20">
        {/* Animated Gradient Border */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 via-pink-500/30 via-cyan-500/30 to-blue-600/30 animate-gradient-x" />
        <div className="absolute inset-[1px] bg-gradient-to-r from-slate-950/98 via-purple-950/95 to-slate-950/98 backdrop-blur-xl" />
        
        {/* Header Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-radial from-primary/30 to-transparent rounded-full blur-2xl animate-pulse-slow" />
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-gradient-radial from-accent/30 to-transparent rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute -top-10 left-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 via-pink-500/15 to-transparent rounded-full blur-3xl" />
          <div className="absolute -top-10 right-0 w-40 h-40 bg-gradient-to-bl from-cyan-500/20 via-blue-500/15 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-transparent via-purple-500/5 to-transparent" />
        </div>
        <div className="container mx-auto px-4 py-5 flex items-center justify-between relative z-10">
          <Logo />
          <nav className="hidden md:flex items-center gap-2">
            <a href="/" className="px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 hover:text-primary transition-all border border-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/20">Home</a>
            <a href="/services" className="px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 hover:text-cyan-400 transition-all border border-cyan-500/20 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/20">Services</a>
            <a href="#about" className="px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 hover:text-purple-400 transition-all border border-purple-500/20 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/20">About</a>
            <a href="#contact" className="px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-pink-500/10 to-rose-500/10 hover:from-pink-500/20 hover:to-rose-500/20 hover:text-pink-400 transition-all border border-pink-500/20 hover:border-pink-500/40 hover:shadow-lg hover:shadow-pink-500/20">Contact</a>
          </nav>
          <div className="flex gap-3">
            <Button onClick={() => navigate("/role-selection")} variant="outline" className="border-primary/40 bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 hover:border-primary/60 shadow-lg shadow-primary/10 hover:shadow-primary/30">
              Login
            </Button>
            <Button onClick={() => navigate("/role-selection")} className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105 transition-all">
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* 3D Animated Hero Image */}
      <section className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/10 to-transparent">
          {/* Road */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-transparent to-transparent" />
          
          {/* Car Moving from Left */}
          <div className="absolute inset-0 flex items-center">
            <div className="animate-car-to-middle">
              <div className="relative">
                <Car className="h-32 w-32 text-primary drop-shadow-2xl" style={{ filter: 'drop-shadow(0 0 30px rgba(6, 182, 212, 0.8))' }} />
                {/* Smoke and Fire appear after car stops */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 animate-smoke-appear">
                  <div className="animate-smoke opacity-60">
                    <div className="w-16 h-16 bg-gradient-to-t from-gray-400/80 to-transparent rounded-full blur-xl" />
                  </div>
                  <div className="animate-smoke-delayed opacity-40">
                    <div className="w-20 h-20 bg-gradient-to-t from-gray-500/60 to-transparent rounded-full blur-2xl" />
                  </div>
                </div>
                {/* Fire */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 animate-fire-appear">
                  <Flame className="h-12 w-12 text-orange-500 animate-pulse" style={{ filter: 'drop-shadow(0 0 20px rgba(249, 115, 22, 0.8))' }} />
                </div>
              </div>
            </div>
          </div>
          
          {/* Walking then Running Mechanic from Right */}
          <div className="absolute inset-0 flex items-center">
            <div className="animate-mechanic-walk-run">
              <div className="flex flex-col items-center">
                <UserRound className="h-24 w-24 text-accent drop-shadow-2xl" style={{ filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.8))' }} />
                <Wrench className="h-8 w-8 text-accent -mt-2" />
              </div>
            </div>
          </div>
          
          {/* Logo and Name Transition */}
          <div className="absolute inset-0 flex items-center justify-center animate-logo-appear pointer-events-none">
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl">
                <Wrench className="h-12 w-12 text-white" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">AutoAid</h1>
            </div>
          </div>
          
          {/* Speed lines */}
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-speed-line" />
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent animate-speed-line" style={{ animationDelay: '0.5s', marginTop: '20px' }} />
          
          {/* Floating particles */}
          <div className="absolute top-20 left-20 w-4 h-4 bg-primary rounded-full animate-float-delayed opacity-60" />
          <div className="absolute top-40 right-32 w-3 h-3 bg-accent rounded-full animate-float opacity-40" />
          <div className="absolute bottom-32 left-40 w-5 h-5 bg-primary rounded-full animate-float-delayed-2 opacity-50" />
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative container mx-auto px-4 py-20 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto space-y-8">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-4">
            🚗 Trusted by 10,000+ Drivers
          </div>
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent leading-tight hover:from-pink-500 hover:via-purple-500 hover:to-cyan-500 transition-all duration-500 cursor-pointer">
            Emergency Roadside Assistance at Your Fingertips
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Connect with verified mechanics instantly. Professional help arrives in under 20 minutes.
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <Button size="lg" className="shadow-glow-primary h-14 px-8 text-lg" onClick={() => navigate("/role-selection")}>
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg" onClick={() => navigate("/services")}>
              View Services
            </Button>
          </div>
          <div className="flex gap-8 justify-center pt-8 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span>24/7 Available</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span>Verified Mechanics</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span>Fast Response</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent pointer-events-none" />
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Why Choose AutoAid?</h2>
          <p className="text-xl bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">Professional assistance when you need it most</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group p-8 rounded-2xl border-2 border-border bg-gradient-to-br from-card/80 to-card/40 backdrop-blur hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/20">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">Verified Mechanics</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every mechanic undergoes thorough background checks and certification verification. Only the best professionals join our network.
            </p>
            <div className="mt-6 flex items-center gap-2 text-primary font-semibold">
              <Award className="h-5 w-5" />
              <span>100% Certified</span>
            </div>
          </div>
          <div className="group p-8 rounded-2xl border-2 border-border bg-gradient-to-br from-card/80 to-card/40 backdrop-blur hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/20">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="h-8 w-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Lightning Fast Response</h3>
            <p className="text-muted-foreground leading-relaxed">
              Average arrival time of just 18 minutes. Our mechanics are strategically located to reach you quickly in emergencies.
            </p>
            <div className="mt-6 flex items-center gap-2 text-primary font-semibold">
              <Clock className="h-5 w-5" />
              <span>Under 20 Minutes</span>
            </div>
          </div>
          <div className="group p-8 rounded-2xl border-2 border-border bg-gradient-to-br from-card/80 to-card/40 backdrop-blur hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/20">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Wrench className="h-8 w-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Complete Service Range</h3>
            <p className="text-muted-foreground leading-relaxed">
              From emergency towing to on-site repairs, battery jumps to fuel delivery. We handle all roadside emergencies professionally.
            </p>
            <div className="mt-6 flex items-center gap-2 text-primary font-semibold">
              <HeadphonesIcon className="h-5 w-5" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 bg-clip-text text-transparent">How It Works</h2>
        <p className="text-center text-xl bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent mb-16">Get help in three simple steps</p>
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">1</div>
              <div>
                <h3 className="font-semibold text-lg mb-1 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">For Riders</h3>
                <p className="text-muted-foreground">Sign up, request assistance, and get connected with nearby verified mechanics instantly.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">2</div>
              <div>
                <h3 className="font-semibold text-lg mb-1 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Track in Real-Time</h3>
                <p className="text-muted-foreground">Monitor mechanic location and estimated arrival time on your dashboard.</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">1</div>
              <div>
                <h3 className="font-semibold text-lg mb-1 bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent">For Mechanics</h3>
                <p className="text-muted-foreground">Register, get verified, and start receiving service requests in your area.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">2</div>
              <div>
                <h3 className="font-semibold text-lg mb-1 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Grow Your Business</h3>
                <p className="text-muted-foreground">Manage jobs, track earnings, and build your reputation on our platform.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-20 bg-gradient-to-b from-purple-900/20 via-indigo-900/10 to-transparent relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-900/5 to-transparent pointer-events-none" />
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">Our Services</h2>
        <p className="text-center text-xl bg-gradient-to-r from-cyan-300 to-emerald-400 bg-clip-text text-transparent mb-12">Comprehensive roadside assistance solutions</p>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
          {[
            { name: "Emergency Towing", desc: "Safe vehicle transport to your destination" },
            { name: "Flat Tire Assistance", desc: "Quick tire repair and replacement" },
            { name: "Battery Jump Start", desc: "Get your vehicle running again" },
            { name: "Fuel Delivery", desc: "Emergency fuel when you run out" },
            { name: "Lockout Service", desc: "Professional key and lock assistance" },
            { name: "Minor Repairs", desc: "On-site mechanical fixes" },
            { name: "Winch Out Service", desc: "Vehicle recovery from difficult spots" },
            { name: "Accident Recovery", desc: "Post-accident vehicle assistance" }
          ].map((service) => (
            <div 
              key={service.name} 
              className="group flex items-start gap-4 p-5 rounded-xl border border-border bg-card/50 backdrop-blur hover:bg-card hover:border-primary transition-all cursor-pointer"
              onClick={() => navigate(`/services/${service.name.toLowerCase().replace(/\s+/g, '-')}`)}
            >
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-lg font-semibold mb-1 bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">{service.name}</h3>
                <p className="text-sm text-muted-foreground">{service.desc}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" onClick={() => navigate("/services")} className="shadow-glow-primary">
            View All Services <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
      
      {/* Floating Car Chatbot Button */}
      <button
        onClick={() => navigate("/live-chat")}
        className="fixed bottom-6 right-6 w-16 h-16 bg-primary rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center z-50"
        title="Chat with Admin"
      >
        <Car className="h-8 w-8 text-white" />
      </button>
    </div>
  );
};

export default Home;
