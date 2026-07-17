import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  const [activePage, setActivePage] = useState<string>("home");
  const [selectedServiceType, setSelectedServiceType] = useState<string>("websites");

  const renderActivePage = () => {
    switch (activePage) {
      case "home":
        return <Home setActivePage={setActivePage} />;
      case "services":
        return (
          <Services
            setActivePage={setActivePage}
            setSelectedServiceType={setSelectedServiceType}
          />
        );
      case "about":
        return <About />;
      case "contact":
        return <Contact selectedServiceType={selectedServiceType} />;
      default:
        return <NotFound setActivePage={setActivePage} />;
    }
  };

  return (
    <div id="pj-app-shell" className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans selection:bg-sky-500/20 selection:text-sky-900">
      {/* Sticky Header Navbar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Page Area */}
      <main id="main-content" className="flex-1">
        {renderActivePage()}
      </main>

      {/* Informative Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
