import React, { useState } from "react";
import { Menu, X, Cpu, ArrowRight } from "lucide-react";
import Button from "./Button";

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", value: "home" },
    { label: "Services", value: "services" },
    { label: "About Us", value: "about" },
    { label: "Contact / Demo", value: "contact" },
  ];

  const handleNavClick = (value: string) => {
    setActivePage(value);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      id="pj-navbar"
      className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md shadow-xs"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          {/* Logo (left) */}
          <div
            id="navbar-logo"
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 border border-sky-200 group-hover:border-sky-400 transition-all duration-300">
              <Cpu className="h-5 w-5 text-sky-600 group-hover:text-sky-500 transition-colors duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                PJ <span className="text-sky-600">Solutions</span>
              </span>
              <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">AI Software Systems</span>
            </div>
          </div>

          {/* Menu links (center - desktop) */}
          <div id="navbar-links-desktop" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.value;
              return (
                <button
                  id={`nav-link-${item.value}`}
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "text-sky-600 bg-sky-50 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* CTA button (right - desktop) */}
          <div id="navbar-cta-desktop" className="hidden md:flex items-center">
            <Button
              id="navbar-cta-request"
              variant="accent"
              size="sm"
              icon={<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />}
              onClick={() => handleNavClick("contact")}
            >
              Request Demo
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <div id="navbar-toggle-mobile" className="flex md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div id="navbar-links-mobile" className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl animate-fade-in">
          <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
            {navItems.map((item) => {
              const isActive = activePage === item.value;
              return (
                <button
                  id={`nav-link-mobile-${item.value}`}
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? "text-sky-600 bg-sky-50/50 font-semibold border-l-2 border-sky-500"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 pb-2 px-3">
              <Button
                id="navbar-cta-mobile"
                variant="accent"
                className="w-full"
                onClick={() => handleNavClick("contact")}
              >
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
