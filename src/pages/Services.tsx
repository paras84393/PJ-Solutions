import React from "react";
import { Layout, Smartphone, Bot, Network, HelpCircle, ArrowRight, ShieldCheck, Cpu, Code, Zap } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import Card from "../components/Card";

interface ServicesProps {
  setActivePage: (page: string) => void;
  setSelectedServiceType: (service: string) => void;
}

export default function Services({ setActivePage, setSelectedServiceType }: ServicesProps) {
  
  const servicesData = [
    {
      id: "websites",
      icon: <Layout className="h-6 w-6" />,
      title: "Custom Websites",
      description: "High-conversion enterprise websites, product landing pages, and responsive portals built with cutting-edge layouts and optimized assets.",
      features: [
        "Fully responsive modern UI designed for desktop, tablet, and mobile",
        "Next-generation static-site rendering for rapid loading times",
        "Optimized for core web vitals and premium search rankings (SEO)",
        "Fully integrated content systems, visual statistics, and local caches",
        "Configured securely with HTTPS and automated daily disaster backups"
      ]
    },
    {
      id: "apps",
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile Apps",
      description: "Native-grade iOS and Android mobile applications developed simultaneously using modular single-codebase architectures.",
      features: [
        "Published cleanly on both Apple App Store and Google Play Store",
        "Ultra-smooth 60FPS UI transitions and hardware-accelerated scrolls",
        "Biometric security authentication (FaceID, fingerprint sensors)",
        "Native push notifications and live socket-based updates",
        "Offline-first client architecture with sync mechanisms"
      ]
    },
    {
      id: "agents",
      icon: <Bot className="h-6 w-6" />,
      title: "AI Agents & Automation",
      description: "Autonomous commercial agents powered by advanced Large Language Models to automate document processing and customer journeys.",
      features: [
        "RAG (Retrieval-Augmented Generation) trained on your internal documentation",
        "24/7 intelligent automated customer support with human escalation",
        "Continuous automated web scraping, data extraction, and CRM tagging",
        "Scheduled AI reports, analytics, and auto-reply email workflows",
        "Secure server-side API integration with leading LLM APIs"
      ]
    },
    {
      id: "integration",
      icon: <Network className="h-6 w-6" />,
      title: "Software Integration",
      description: "Bridge legacy systems with modern cloud APIs, database architectures, and automated synchronization pipelines.",
      features: [
        "Flawless connectors with ERP systems, CRMs (Salesforce, HubSpot), and Stripe",
        "Enterprise database migrations with zero-downtime replication layers",
        "Custom, highly-documented RESTful or GraphQL API gateways",
        "Message queues (RabbitMQ/Redis) for decoupled asynchronous tasks",
        "Comprehensive automated monitoring dashboard for system sync metrics"
      ]
    },
    {
      id: "consulting",
      icon: <HelpCircle className="h-6 w-6" />,
      title: "AI & Tech Consulting",
      description: "Strategic guidance on selecting proper models, refining training parameters, and structuring cloud infrastructure for scale.",
      features: [
        "Rigorous ROI feasibility studies and custom AI pipeline prototyping",
        "Comprehensive model comparison (latency, accuracy, token pricing models)",
        "Step-by-step database structuring and schema design workshops",
        "Detailed cloud hosting cost audits and scaling bottleneck analyses",
        "Custom technical design documents ready for internal engineering teams"
      ]
    }
  ];

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServiceType(serviceId);
    setActivePage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="services-page" className="py-16 md:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 flex flex-col gap-4">
          <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Capabilities</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-950 tracking-tight leading-tight">
            Comprehensive Digital &amp; <br />
            <span className="text-sky-600 text-glow-accent">
              AI Software Solutions
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 leading-relaxed">
            PJ Solutions engineers custom ecosystems optimized for speed, reliability, and security. Explore our core services and get a fixed-scope proposal in 24 hours.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div id="services-page-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
              ctaText="Get Proposal"
              onCtaClick={() => handleServiceSelect(service.id)}
            />
          ))}
        </div>

        {/* Highlight Banner block: Custom proprietary pipeline */}
        <Card id="services-pipeline-highlight" className="bg-white border-slate-200 p-8 md:p-12 shadow-sm" glowOnHover={false}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-sky-50 border border-sky-100 text-sky-600 text-[10px] font-mono w-fit uppercase tracking-wider">
                <Cpu className="h-3.5 w-3.5" />
                <span>Proprietary AI Pipeline</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Accelerating Engineering without Sacrificing Standards
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Most agencies copy-paste templates or rely on slow hand-coding processes. At PJ Solutions, we operate custom developer agent software that automates infrastructure deployment, test suite compiling, and schema migrations. You get custom, tailored software at a fraction of the cost and 10x faster.
              </p>
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80">
                <Code className="h-6 w-6 text-sky-600 mb-2" />
                <span className="text-lg font-bold text-slate-900 block">Pure TS</span>
                <span className="text-[10px] font-mono text-slate-400">Fully typed codebase</span>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80">
                <Zap className="h-6 w-6 text-sky-600 mb-2" />
                <span className="text-lg font-bold text-slate-900 block">100% Core</span>
                <span className="text-[10px] font-mono text-slate-400">Optimized performance</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
