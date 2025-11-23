import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";
import { UniverseBackground } from "@/components/UniverseBackground";
import { api } from "@/lib/api";

const MechanicSignup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", licenseNumber: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    if (!formData.name || !formData.email || !formData.phone || !formData.licenseNumber || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }
    
    setLoading(true);
    try {
      const data = await api.register({ ...formData, role: 'mechanic' });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success("Account created! Pending verification.");
      navigate("/mechanic/dashboard");
    } catch (error) {
      toast.error("Registration failed. Email may already exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md relative z-10">
        <div className="mb-8 flex flex-col items-center gap-3">
          <Logo size="lg" />
          <h1 className="text-3xl font-bold text-gray-900">Mechanic Sign Up</h1>
        </div>

        <div className="rounded-2xl border-2 border-transparent bg-gradient-to-br from-purple-500/30 to-pink-500/30 backdrop-blur-xl shadow-2xl p-1">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-900">Full Name</Label>
              <Input id="name" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-900">Email</Label>
              <Input id="email" type="email" placeholder="mechanic@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-gray-900">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 234 567 8900" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="licenseNumber" className="text-gray-900">License Number</Label>
              <Input id="licenseNumber" placeholder="MC-12345" value={formData.licenseNumber} onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})} className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-900">Password</Label>
              <div className="relative">
                <Input id="password" type={showPassword ? "text" : "password"} placeholder="Create password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="h-12 pr-12" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-900">Confirm Password</Label>
              <Input id="confirmPassword" type="password" placeholder="Confirm password" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} className="h-12" />
            </div>

            <Button type="submit" className="h-12 w-full" disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Button variant="link" onClick={() => navigate("/mechanic/login")} className="text-gray-900">Already have an account? Sign In</Button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicSignup;
