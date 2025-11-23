import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./components/DashboardLayout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import RoleSelection from "./pages/RoleSelection";
import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignup";
import UserLogin from "./pages/UserLogin";
import UserSignup from "./pages/UserSignup";
import MechanicLogin from "./pages/MechanicLogin";
import MechanicSignup from "./pages/MechanicSignup";
import Dashboard from "./pages/Dashboard";
import AdminRequests from "./pages/AdminRequests";
import UserDashboard from "./pages/UserDashboard";
import UserSupport from "./pages/UserSupport";
import UserTracking from "./pages/UserTracking";
import UserProfile from "./pages/UserProfile";
import UserPayment from "./pages/UserPayment";
import MechanicDashboard from "./pages/MechanicDashboard";
import MechanicProfile from "./pages/MechanicProfile";
import Chatbot from "./pages/Chatbot";
import LiveChat from "./pages/LiveChat";
import UserManagement from "./components/UserManagement";
import MechanicVerification from "./pages/MechanicVerification";
import Tickets from "./pages/Tickets";
import Payments from "./pages/Payments";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/signup" element={<AdminSignup />} />
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/user/signup" element={<UserSignup />} />
          <Route path="/mechanic/login" element={<MechanicLogin />} />
          <Route path="/mechanic/signup" element={<MechanicSignup />} />
          
          <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          <Route path="/admin/requests" element={<DashboardLayout><AdminRequests /></DashboardLayout>} />
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/support" element={<UserSupport />} />
          <Route path="/user/tracking" element={<UserTracking />} />
          <Route path="/user/profile" element={<UserProfile />} />
          <Route path="/user/payment/:requestId" element={<UserPayment />} />
          <Route path="/user/chatbot" element={<Chatbot />} />
          <Route path="/live-chat" element={<LiveChat />} />
          <Route path="/mechanic/dashboard" element={<MechanicDashboard />} />
          <Route path="/mechanic/profile" element={<MechanicProfile />} />
          
          <Route path="/users" element={<DashboardLayout><UserManagement /></DashboardLayout>} />
          <Route path="/mechanics" element={<DashboardLayout><MechanicVerification /></DashboardLayout>} />
          <Route path="/tickets" element={<DashboardLayout><Tickets /></DashboardLayout>} />
          <Route path="/payments" element={<DashboardLayout><Payments /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><div className="p-8"><h1 className="text-2xl font-bold">Settings</h1></div></DashboardLayout>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
