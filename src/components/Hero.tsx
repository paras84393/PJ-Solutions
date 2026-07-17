import React, { useEffect, useRef } from "react";
import { ArrowRight, ShieldCheck, Zap, Sparkles } from "lucide-react";
import Button from "./Button";
import gsap from "gsap";

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const bulletsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant, fast, and smooth stagger entrance using GSAP
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      
      tl.fromTo(titleRef.current, 
        { opacity: 0, y: 15 }, 
        { opacity: 1, y: 0, duration: 0.4, delay: 0.1 }
      )
      .fromTo(subtitleRef.current, 
        { opacity: 0, y: 10 }, 
        { opacity: 1, y: 0, duration: 0.35 },
        "-=0.25"
      )
      .fromTo(bulletsRef.current?.children || [], 
        { opacity: 0, x: -10 }, 
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.08 },
        "-=0.2"
      )
      .fromTo(ctaRef.current, 
        { opacity: 0, scale: 0.97 }, 
        { opacity: 1, scale: 1, duration: 0.25 },
        "-=0.15"
      )
      .fromTo(visualRef.current, 
        { opacity: 0, y: 20, scale: 0.99 }, 
        { opacity: 1, y: 0, scale: 1, duration: 0.5 },
        "-=0.3"
      );
    }, containerRef);

    return () => ctx.revert(); // clean up GSAP animation context
  }, []);

  return (
    <div
      id="hero-section"
      ref={containerRef}
      className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-36 bg-slate-50 border-b border-slate-100"
    >
      {/* Dynamic background ambient blob grids with sky-blue branding */}
      <div className="absolute top-1/4 right-0 -z-10 h-96 w-96 rounded-full bg-sky-200/20 blur-3xl" />
      <div className="absolute top-1/3 left-10 -z-10 h-80 w-80 rounded-full bg-cyan-100/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-100 w-fit text-sky-600 text-xs font-mono">
              <Sparkles className="h-3 w-3" />
              <span>Next-Gen AI Development Agency</span>
            </div>

            <h1
              ref={titleRef}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-950 leading-[1.1]"
            >
              AI-Powered Solutions, <br />
              <span className="text-sky-600 text-glow-accent">
                Built Faster.
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl"
            >
              Get your custom software delivered quickly with modern design. We design and build enterprise websites, native mobile applications, and commercial-grade AI agents from scratch.
            </p>

            {/* Three key benefit bullets */}
            <div
              ref={bulletsRef}
              className="flex flex-col gap-3.5 my-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-50 border border-sky-100 text-sky-600">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">10x Speed:</strong> Proprietary generative compilation engine for fast delivery.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-50 border border-sky-100 text-sky-600">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">AI Built-In:</strong> Native Large Language Model orchestration & workflows.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-50 border border-sky-100 text-sky-600">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </div>
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">Enterprise Polish:</strong> Multi-layered audits for security, latency, and scale.
                </p>
              </div>
            </div>

            <div ref={ctaRef} className="flex flex-wrap items-center gap-4 mt-2">
              <Button
                id="hero-cta-demo"
                variant="primary"
                size="lg"
                onClick={onCtaClick}
                icon={<ArrowRight className="h-5 w-5" />}
              >
                Request Demo
              </Button>
              <Button
                id="hero-cta-learn-more"
                variant="outline"
                size="lg"
                onClick={() => {
                  const el = document.getElementById("what-we-do-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Services
              </Button>
            </div>
          </div>

          {/* Hero Right Visual Element */}
          <div ref={visualRef} className="lg:col-span-5 relative w-full flex justify-center">
            <div className="relative w-full max-w-md aspect-square bg-white rounded-2xl border border-slate-250 p-5 shadow-lg box-glow overflow-hidden flex flex-col justify-between">
              {/* Decorative design assets inside card */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
              
              {/* Fake top-bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 z-10">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="text-[10px] font-mono text-slate-400 ml-2">pj-solutions-agent.sh</span>
                </div>
                <div className="h-4 px-2 rounded bg-slate-50 border border-slate-200 text-[9px] text-slate-500 font-mono flex items-center">
                  v2.5.0-LATEST
                </div>
              </div>

              {/* Fake agent conversation UI inside card */}
              <div className="flex-1 flex flex-col gap-4 py-4 overflow-hidden justify-end z-10 font-mono text-xs">
                <div className="flex flex-col gap-1.5 text-left opacity-80">
                  <span className="text-sky-600 text-[10px] font-bold">&gt; USER_REQUEST</span>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-700">
                    Need a custom ERP website with native inventory forecasting. Delivery in 10 days?
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 text-left">
                  <span className="text-sky-600 text-[10px] font-bold">&gt; PJ_AGENT_RESPONSE</span>
                  <div className="bg-sky-50 border border-sky-100 rounded p-2.5 text-slate-800 shadow-xs">
                    <span className="text-sky-600 font-semibold">⚡ Initialized core stack.</span> Scaffolded database schemas, optimized index queries. Forecast pipeline completed via Gemini. Code compiles successfully.
                  </div>
                </div>
              </div>

              {/* Fake status bar at bottom */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 z-10 font-mono text-[10px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  AGENT READY
                </span>
                <span>COMPILATION: 0.12s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
