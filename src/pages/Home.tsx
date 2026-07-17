import React, { useEffect, useRef } from "react";
import { Layout, Smartphone, Bot, ArrowRight, Clock, Cpu, Palette, PhoneCall, HelpCircle, ChevronDown, CheckCircle, Award, Target, Coins } from "lucide-react";
import Hero from "../components/Hero";
import Button from "../components/Button";
import Card from "../components/Card";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HomeProps {
  setActivePage: (page: string) => void;
}

export default function Home({ setActivePage }: HomeProps) {
  const chooseUsRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant, fast, and smooth scroll triggered animations
    const ctx = gsap.context(() => {
      // Why Choose Us staggering with safe string selector trigger
      gsap.fromTo(".choose-us-card", 
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: "power2.out", scrollTrigger: {
          trigger: "#why-choose-us-section",
          start: "top 85%",
        }}
      );

      // Timeline staggering
      gsap.fromTo(".step-box",
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.35, stagger: 0.08, ease: "power2.out" }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleCtaClick = () => {
    setActivePage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleServicesClick = () => {
    setActivePage("services");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Why Choose Us Specs
  const features = [
    {
      icon: <Clock className="h-6 w-6 text-sky-600" />,
      title: "Fast Delivery",
      description: "Get your product built and shipped 10x faster using our proprietary AI development accelerators."
    },
    {
      icon: <Cpu className="h-6 w-6 text-sky-600" />,
      title: "AI Built-In",
      description: "Native Large Language Model integrations and automated agents built into your system from day one."
    },
    {
      icon: <Palette className="h-6 w-6 text-sky-600" />,
      title: "Modern Design",
      description: "Clean, professional, high-performance interfaces tailored strictly for your target demographics."
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-sky-600" />,
      title: "Real Support",
      description: "24/7 priority support with dedicated engineers and automated real-time performance logging."
    },
    {
      icon: <Coins className="h-6 w-6 text-sky-600" />,
      title: "Clear Pricing",
      description: "Predictable, fixed-scope contracts with zero hidden fees and modular milestone-based payments."
    }
  ];

  // How It Works Steps
  const steps = [
    {
      num: "01",
      title: "Discovery",
      description: "We analyze your workflows and goals to design the perfect AI software specification."
    },
    {
      num: "02",
      title: "Design & Build",
      description: "We orchestrate layout systems, database schemas, and custom AI agents 10x faster."
    },
    {
      num: "03",
      title: "Rigorous Launch",
      description: "We deploy onto optimized cloud infrastructure (Cloud Run/Vercel) with latency profiling."
    },
    {
      num: "04",
      title: "Scale & Growth",
      description: "We continuously monitor telemetry, upgrade model dependencies, and expand system modules."
    }
  ];

  // FAQ list
  const faqs = [
    {
      q: "How can you build software 10x faster than traditional agencies?",
      a: "We integrate proprietary generative development agents directly into our code pipeline. These compiler agents handle standard boilerplate setup, API mockups, and database migrations in seconds, enabling our engineers to focus 100% of their energy on custom business logic and flawless UI precision."
    },
    {
      q: "Can I upgrade or customize the AI models in the future?",
      a: "Absolutely. All of our custom websites, apps, and AI agents are designed modularly. Switching from one LLM orchestrator (e.g., Gemini 3.5 Flash) to a different backend version can be done in minutes with zero database downtime."
    },
    {
      q: "Do you offer post-launch maintenance?",
      a: "Yes. Every contract includes 30 days of complimentary enterprise support, coverage for any critical bug fixes, and cloud hosting audits. We also offer affordable monthly support retainers for continuous feature expansion."
    },
    {
      q: "Are my API keys and database parameters secure?",
      a: "Yes, security is our primary focus. All API credentials and database connectors are strictly isolated server-side on secure cloud endpoints. Your secrets are never transmitted or exposed to client browsers."
    }
  ];

  return (
    <div id="homepage-container" className="flex flex-col">
      {/* 1. Hero Section */}
      <Hero onCtaClick={handleCtaClick} />

      {/* 2. What We Do Section */}
      <section id="what-we-do-section" className="py-20 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Core Services</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              Futuristic Software, Engineered to Perform
            </h2>
            <p className="text-sm md:text-base text-slate-500 leading-relaxed">
              We specialize in custom web applications, native mobile apps, and automated AI workflows. Explore our primary digital capabilities.
            </p>
          </div>

          <div id="what-we-do-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Service 1 */}
            <Card id="wwd-websites" className="flex flex-col justify-between h-full bg-white border-slate-200" glowOnHover={true}>
              <div>
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600 mb-6">
                  <Layout className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2.5">Custom Websites</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Stunning, responsive interfaces and enterprise portals optimized for SEO, high-conversions, and seamless mobile engagement.
                </p>
              </div>
              <button
                id="wwd-link-websites"
                onClick={handleServicesClick}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-600 hover:text-sky-500 hover:underline transition-all mt-4 text-left cursor-pointer"
              >
                Learn More <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </Card>

            {/* Service 2 */}
            <Card id="wwd-apps" className="flex flex-col justify-between h-full bg-white border-slate-200" glowOnHover={true}>
              <div>
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600 mb-6">
                  <Smartphone className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2.5">Mobile Applications</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Native iOS and Android software with instant startup speeds, elegant native animations, and offline-first storage capabilities.
                </p>
              </div>
              <button
                id="wwd-link-apps"
                onClick={handleServicesClick}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-600 hover:text-sky-500 hover:underline transition-all mt-4 text-left cursor-pointer"
              >
                Learn More <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </Card>

            {/* Service 3 */}
            <Card id="wwd-agents" className="flex flex-col justify-between h-full bg-white border-slate-200" glowOnHover={true}>
              <div>
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600 mb-6">
                  <Bot className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2.5">Commercial AI Agents</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Autonomous LLM agents that query documents, triage customer inquiries, automate cold sales, and trigger backend jobs.
                </p>
              </div>
              <button
                id="wwd-link-agents"
                onClick={handleServicesClick}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-600 hover:text-sky-500 hover:underline transition-all mt-4 text-left cursor-pointer"
              >
                Learn More <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section id="why-choose-us-section" ref={chooseUsRef} className="py-20 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Our Advantage</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              Enterprise Polish with AI Development Speed
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              We stand apart by delivering production-ready, custom software on accelerated timelines without sacrificing performance, security, or design beauty.
            </p>
          </div>

          <div id="choose-us-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
            {features.map((feat, idx) => (
              <Card
                id={`choose-us-feat-${idx}`}
                key={idx}
                className="choose-us-card flex flex-col gap-4 bg-white border-slate-200 shadow-xs"
                glowOnHover={true}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 border border-sky-100 shrink-0">
                  {feat.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-base font-bold text-slate-900 tracking-tight">{feat.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{feat.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section id="how-it-works-section" ref={stepsRef} className="py-20 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16 flex flex-col gap-4">
            <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Our Process</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              From Concept to Launch in Four Structured Steps
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              We leverage highly efficient agile processes so that your system is transparently designed, tested, and shipped.
            </p>
          </div>

          <div id="how-it-works-grid" className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left relative">
            {steps.map((step, idx) => (
              <div
                id={`step-container-${idx}`}
                key={idx}
                className="step-box relative flex flex-col gap-4 p-6 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors shadow-xs hover:shadow-sm"
              >
                {/* Step Line Arrow Decorator (Desktop only) */}
                {idx < 3 && (
                  <div className="hidden md:block absolute top-12 -right-4 translate-x-1/2 z-10 text-slate-200">
                    <ArrowRight className="h-5 w-5 animate-pulse text-sky-600/30" />
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <span className="font-mono text-3xl font-extrabold text-sky-600">
                    {step.num}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Phase</span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ Section (Bonus!) */}
      <section id="faq-section" className="py-20 bg-slate-50/50 border-t border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Frequently Asked</span>
            <h2 className="font-display text-3xl font-bold text-slate-950 tracking-tight">Common Inquiries</h2>
            <p className="text-sm text-slate-500">Everything you need to know about our technology stack and delivery model.</p>
          </div>

          <div id="faq-list" className="flex flex-col gap-4">
            {faqs.map((faq, idx) => (
              <Card
                id={`faq-item-${idx}`}
                key={idx}
                className="bg-white border-slate-200 hover:border-sky-200 transition-colors"
                glowOnHover={false}
                padding="md"
              >
                <div className="flex gap-4 items-start text-left">
                  <div className="p-1.5 rounded-lg bg-sky-50 border border-sky-100 text-sky-600 shrink-0 mt-0.5">
                    <HelpCircle className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 tracking-tight leading-snug">
                      {faq.q}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call-to-Action Section */}
      <section id="cta-section" className="py-20 bg-white border-t border-slate-100 relative overflow-hidden">
        {/* Neon decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-sky-400/5 blur-3xl -z-10 animate-pulse" />

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 border border-sky-100 text-sky-600">
            <PhoneCall className="h-5 w-5" />
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              Ready to Accelerate Your Project?
            </h2>
            <p className="text-sm md:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              Let&apos;s discuss your custom application needs. Run our interactive AI estimator or schedule an active engineer discovery call right now.
            </p>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <Button
              id="cta-contact-btn-home"
              variant="accent"
              size="lg"
              onClick={handleCtaClick}
              icon={<ArrowRight className="h-5 w-5" />}
            >
              Contact Us Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
