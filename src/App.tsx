import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import SearchStylists from "./pages/SearchStylists";
import StylistProfile from "./pages/StylistProfile";
import ParentOnboarding from "./pages/onboarding/ParentOnboarding";
import StylistOnboarding from "./pages/onboarding/StylistOnboarding";
import ParentDashboard from "./pages/ParentDashboard";
import StylistDashboard from "./pages/StylistDashboard";
import ParentSignup from "./pages/ParentSignup";
import StylistSignup from "./pages/StylistSignup";
import HairEducation from "./pages/HairEducation";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signup/parent" element={<ParentSignup />} />
          <Route path="/signup/stylist" element={<StylistSignup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/search" element={<SearchStylists />} />
          <Route path="/stylist/:id" element={<StylistProfile />} />
          <Route path="/onboarding/parent" element={<ParentOnboarding />} />
          <Route path="/onboarding/stylist" element={<StylistOnboarding />} />
          <Route path="/dashboard" element={<ParentDashboard />} />
          <Route path="/dashboard/stylist" element={<StylistDashboard />} />
          <Route path="/education" element={<HairEducation />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
