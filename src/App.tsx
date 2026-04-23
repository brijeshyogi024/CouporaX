import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Companies from "./pages/Companies";
import CompanyDetail from "./pages/CompanyDetail";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import AffiliateDisclosure from "./pages/AffiliateDisclosure";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import NotFound from "./pages/NotFound";
import CategoryPage from "./pages/CategoryPage";
import TravelTips from "./pages/TravelTips";
import BudgetTravel from "./pages/BudgetTravel";
import PackingChecklist from "./pages/PackingChecklist";
import BookingHacks from "./pages/BookingHacks";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/company/:slug" element={<CompanyDetail />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogDetail />} />
          <Route path="/flights" element={<CategoryPage categoryKey="flights" />} />
          <Route path="/hotels" element={<CategoryPage categoryKey="hotels" />} />
          <Route path="/bus-tickets" element={<CategoryPage categoryKey="bus-tickets" />} />
          <Route path="/holiday-packages" element={<CategoryPage categoryKey="holiday-packages" />} />
          <Route path="/affiliate-disclosure" element={<AffiliateDisclosure />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/travel-tips" element={<TravelTips />} />
          <Route path="/budget-travel" element={<BudgetTravel />} />
          <Route path="/packing-checklist" element={<PackingChecklist />} />
          <Route path="/booking-hacks" element={<BookingHacks />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
