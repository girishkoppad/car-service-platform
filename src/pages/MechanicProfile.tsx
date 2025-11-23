import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, User, Mail, Phone, MapPin, Calendar, Edit, Award, Star, Wrench } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const MechanicProfile = () => {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    licenseNumber: "",
    specialization: ""
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: "456 Service Lane, Mumbai",
        licenseNumber: "MC-12345",
        specialization: "All Vehicle Types"
      });
    }
  }, []);

  const handleSave = () => {
    toast.success("Profile updated successfully!");
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border p-4 flex items-center justify-between">
        <Logo />
        <Button variant="outline" onClick={() => navigate("/mechanic/dashboard")}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Button>
      </header>

      <div className="container mx-auto p-6 max-w-3xl">
        <div className="text-center mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
            <Wrench className="h-12 w-12 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold mb-2">{formData.name}</h1>
          <p className="text-muted-foreground">Certified Mechanic</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">4.8 Rating</span>
            <span className="text-muted-foreground">• 12 Jobs Completed</span>
          </div>
        </div>

        <div className="p-8 rounded-2xl border border-border bg-card mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Profile Information</h2>
            <Button variant="outline" onClick={() => setEditing(!editing)}>
              <Edit className="mr-2 h-4 w-4" />
              {editing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>

          <div className="space-y-6">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <div className="flex items-center gap-3 mt-2">
                <User className="h-5 w-5 text-muted-foreground" />
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  disabled={!editing}
                  className="h-12"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <div className="flex items-center gap-3 mt-2">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  disabled={!editing}
                  className="h-12"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <div className="flex items-center gap-3 mt-2">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  disabled={!editing}
                  className="h-12"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address">Service Area</Label>
              <div className="flex items-center gap-3 mt-2">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  disabled={!editing}
                  className="h-12"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="license">License Number</Label>
              <div className="flex items-center gap-3 mt-2">
                <Award className="h-5 w-5 text-muted-foreground" />
                <Input
                  id="license"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                  disabled={!editing}
                  className="h-12"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="specialization">Specialization</Label>
              <div className="flex items-center gap-3 mt-2">
                <Wrench className="h-5 w-5 text-muted-foreground" />
                <Input
                  id="specialization"
                  value={formData.specialization}
                  onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                  disabled={!editing}
                  className="h-12"
                />
              </div>
            </div>

            {editing && (
              <Button className="w-full h-12 shadow-glow-primary" onClick={handleSave}>
                Save Changes
              </Button>
            )}
          </div>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card">
          <h3 className="text-xl font-semibold mb-4">Performance Statistics</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-card/50 border border-border text-center">
              <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-muted-foreground">Jobs Completed</p>
            </div>
            <div className="p-4 rounded-lg bg-card/50 border border-border text-center">
              <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">4.8</p>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div className="p-4 rounded-lg bg-card/50 border border-border text-center">
              <span className="text-3xl mx-auto mb-2 block">₹</span>
              <p className="text-2xl font-bold">₹8,500</p>
              <p className="text-sm text-muted-foreground">Total Earnings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicProfile;
