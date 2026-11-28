import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import Index from "./pages/Index";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import PaymentPage from "./pages/PaymentPage";
import NotFound from "./pages/NotFound";
import GlobalButterflyLayer from "./components/GlobalButterflyLayer";

function App() {
  return (
    <Router>
      {/* Global Interactive Neon Butterfly Animation Layer */}
      <GlobalButterflyLayer />

      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;