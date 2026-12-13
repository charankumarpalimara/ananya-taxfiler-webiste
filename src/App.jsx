import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import ClientShell from "./components/ClientShell";
import Home from "./views/Home";
import About from "./views/About";
import Services from "./views/Services";
import ServiceDetail from "./views/ServiceDetail";
import Bookkeeping from "./views/Bookkeeping";
import Payroll from "./views/Payroll";
import Taxes from "./views/Taxes";
import Forms from "./views/Forms";
import Industries from "./views/Industries";
import Contact from "./views/Contact";
import UserDashboard from "./user-dashboard/UserDashboard";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const elem = document.querySelector(hash);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ClientShell>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:serviceId" element={<ServiceDetail />} />
        <Route path="/bookkeeping" element={<Bookkeeping />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/taxes" element={<Taxes />} />
        <Route path="/forms" element={<Forms />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ClientShell>
  );
}
