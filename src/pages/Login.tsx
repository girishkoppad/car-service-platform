import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MessageSquare, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      toast.success("Login successful!");
      navigate("/dashboard");
    } else {
      toast.error("Please fill in all fields");
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Atmospheric road background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-background to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent" />
      </div>

      {/* Road lines effect */}
      <div className="absolute inset-0 flex items-end justify-center perspective-1000">
        <div className="w-full h-full relative">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute bottom-0 left-1/2 h-24 w-1 bg-gradient-to-t from-muted/40 to-transparent"
              style={{
                transform: `translateX(-50%) translateZ(${i * -200}px) translateY(${i * 50}px)`,
                opacity: 1 - i * 0.15,
              }}
            />
          ))}
        </div>
      </div>

      {/* Login Form */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-12 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-glow-primary">
                <MessageSquare className="h-7 w-7 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold text-foreground">CAR CARE</span>
            </div>
          </div>

          {/* Form Card */}
          <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-8 shadow-2xl">
            <h1 className="mb-8 text-center text-3xl font-bold text-foreground">
              Welcome Back
            </h1>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-secondary border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-secondary border-border pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="h-12 w-full bg-gradient-to-r from-primary to-accent shadow-glow-primary"
              >
                Sign In
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors underline"
                >
                  Forgot Password?
                </button>
              </div>
            </form>
          </div>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            © 2024 CAR CARE. All Rights Reserved.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
