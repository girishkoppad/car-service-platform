import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, User, Wrench } from "lucide-react";
import { Logo } from "@/components/Logo";
import { UniverseBackground } from "@/components/UniverseBackground";

const RoleSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Logo size="lg" />
          </div>
          <h1 className="text-4xl font-bold mb-2 text-gray-900">Choose Your Role</h1>
          <p className="text-gray-600">Select how you want to use AutoAid</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 rounded-lg border border-gray-300 bg-gradient-to-br from-blue-100/50 to-gray-100/50 backdrop-blur-sm shadow-sm hover:border-primary hover:shadow-md transition-all cursor-pointer" onClick={() => navigate("/admin/login")}>
            <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-center mb-2 text-gray-900">Admin</h2>
            <p className="text-muted-foreground text-center mb-6">Manage platform, verify mechanics, handle support</p>
            <Button className="w-full" variant="outline">Continue as Admin</Button>
          </div>

          <div className="p-8 rounded-lg border border-gray-300 bg-gradient-to-br from-blue-100/50 to-gray-100/50 backdrop-blur-sm shadow-sm hover:border-primary hover:shadow-md transition-all cursor-pointer" onClick={() => navigate("/user/login")}>
            <User className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-center mb-2 text-gray-900">User</h2>
            <p className="text-muted-foreground text-center mb-6">Request roadside assistance for your vehicle</p>
            <Button className="w-full" variant="outline">Continue as User</Button>
          </div>

          <div className="p-8 rounded-lg border border-gray-300 bg-gradient-to-br from-blue-100/50 to-gray-100/50 backdrop-blur-sm shadow-sm hover:border-primary hover:shadow-md transition-all cursor-pointer" onClick={() => navigate("/mechanic/login")}>
            <Wrench className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-center mb-2 text-gray-900">Mechanic</h2>
            <p className="text-muted-foreground text-center mb-6">Provide services and grow your business</p>
            <Button className="w-full" variant="outline">Continue as Mechanic</Button>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" onClick={() => navigate("/")} className="bg-primary text-white hover:bg-primary/90 border-primary">Back to Home</Button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
