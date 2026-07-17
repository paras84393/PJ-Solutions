import React from "react";
import { Cpu, Mail, Phone, MapPin, Linkedin, Github, Twitter, Send } from "lucide-react";

interface FooterProps {
  setActivePage: (page: string) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="pj-footer" className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Company Column */}
          <div id="footer-col-company" className="flex flex-col gap-4">
            <div
              className="flex items-center gap-2 cursor-pointer group w-fit"
              onClick={() => handleLinkClick("home")}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 border border-sky-100">
                <Cpu className="h-4.5 w-4.5 text-sky-600" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                PJ <span className="text-sky-600">Solutions</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Futuristic custom software, responsive apps, and commercial AI agents built and delivered 10x faster using our proprietary AI development pipeline.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-2">
              <a
                id="footer-social-linkedin"
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 hover:text-sky-600 hover:border-sky-300 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                id="footer-social-github"
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 hover:text-sky-600 hover:border-sky-300 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                id="footer-social-twitter"
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 hover:text-sky-600 hover:border-sky-300 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div id="footer-col-links" className="flex flex-col gap-4">
            <h3 className="font-display text-sm font-semibold text-slate-800 tracking-wider uppercase">Navigation</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <button
                  id="footer-link-home"
                  onClick={() => handleLinkClick("home")}
                  className="text-sm text-slate-500 hover:text-sky-600 transition-colors cursor-pointer text-left"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button
                  id="footer-link-services"
                  onClick={() => handleLinkClick("services")}
                  className="text-sm text-slate-500 hover:text-sky-600 transition-colors cursor-pointer text-left"
                >
                  Services & Products
                </button>
              </li>
              <li>
                <button
                  id="footer-link-about"
                  onClick={() => handleLinkClick("about")}
                  className="text-sm text-slate-500 hover:text-sky-600 transition-colors cursor-pointer text-left"
                >
                  About Our Team
                </button>
              </li>
              <li>
                <button
                  id="footer-link-contact"
                  onClick={() => handleLinkClick("contact")}
                  className="text-sm text-slate-500 hover:text-sky-600 transition-colors cursor-pointer text-left"
                >
                  Request a Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div id="footer-col-services" className="flex flex-col gap-4">
            <h3 className="font-display text-sm font-semibold text-slate-800 tracking-wider uppercase">Our Capabilities</h3>
            <ul className="flex flex-col gap-2.5">
              <li className="text-sm text-slate-500">Custom Web Applications</li>
              <li className="text-sm text-slate-500">Mobile Apps (iOS & Android)</li>
              <li className="text-sm text-slate-500">Commercial AI Agents</li>
              <li className="text-sm text-slate-500">Software Integrations</li>
              <li className="text-sm text-slate-500">AI Architecture Consulting</li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div id="footer-col-contact" className="flex flex-col gap-4">
            <h3 className="font-display text-sm font-semibold text-slate-800 tracking-wider uppercase">Get In Touch</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
                <div className="flex flex-col text-left">
                  <span className="text-xs text-slate-400">Email Us</span>
                  <a href="mailto:solutions@pj.solutions" className="text-sm text-slate-600 hover:text-sky-600 transition-colors">
                    solutions@pj.solutions
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
                <div className="flex flex-col text-left">
                  <span className="text-xs text-slate-400">Call Us</span>
                  <a href="tel:+18005550199" className="text-sm text-slate-600 hover:text-sky-600 transition-colors">
                    +1 (800) 555-0199
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
                <div className="flex flex-col text-left">
                  <span className="text-xs text-slate-400">Silicon Valley Headquarters</span>
                  <span className="text-sm text-slate-600 leading-normal">
                    440 N Wolfe Rd, Sunnyvale, CA 94085
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 font-mono">
            &copy; {currentYear} PJ Solutions Inc. All rights reserved. Registered AI Software Vendor.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-slate-400 hover:text-sky-600 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-xs text-slate-400 hover:text-sky-600 transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-xs text-slate-400 hover:text-sky-600 transition-colors cursor-pointer">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
