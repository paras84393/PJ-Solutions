import React from "react";
import { Award, Eye, Heart, Target, Users, Code, Compass, Shield } from "lucide-react";
import Card from "../components/Card";

export default function About() {
  const team = [
    {
      name: "Paras Jain",
      title: "CEO &amp; Principal AI Architect",
      bio: "Former systems architect with 8+ years designing scalable cloud backends and LLM orchestrations. Leading technical strategy and compiler integrations at PJ Solutions.",
      initials: "PJ",
      accent: "from-blue-600 to-indigo-600"
    },
    {
      name: "Sarah Chen",
      title: "Chief Design Officer",
      bio: "Award-winning interface designer focusing on functional, responsive layout systems. Ensuring PJ Solutions projects maintain elite typography, rhythm, and pixel precision.",
      initials: "SC",
      accent: "from-cyan-600 to-teal-600"
    },
    {
      name: "Marcus Vance",
      title: "Head of Systems Engineering",
      bio: "Security specialist and database architect focusing on zero-downtime replication layers, automated test suites, and high-performance routing protocols.",
      initials: "MV",
      accent: "from-violet-600 to-purple-600"
    }
  ];

  const values = [
    {
      icon: <Compass className="h-5 w-5 text-sky-600" />,
      title: "Architectural Honesty",
      description: "We write clean, semantic, and highly performant code. We do not use bloated frameworks or add unrequested system overhead."
    },
    {
      icon: <Shield className="h-5 w-5 text-sky-600" />,
      title: "Uncompromising Security",
      description: "Database configurations, user credentials, and API connectors are securely locked server-side. Customer privacy is our code priority."
    },
    {
      icon: <Users className="h-5 w-5 text-sky-600" />,
      title: "Human Partnership",
      description: "We treat your project as our own. We schedule direct engineering feedback loops and deliver transparent proposals in 24 hours."
    }
  ];

  return (
    <div id="about-page" className="py-16 md:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 flex flex-col gap-4">
          <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Our Story</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-950 tracking-tight leading-tight">
            Pioneering the Future of <br />
            <span className="text-sky-600 text-glow-accent">
              AI-Accelerated Software
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 leading-relaxed">
            PJ Solutions was founded to bridge the gap between traditional manual development cycles and the incredible possibilities of generative AI pipelines.
          </p>
        </div>

        {/* Story Section: Two columns */}
        <div id="about-story-section" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 text-left">
          <div className="flex flex-col gap-5 leading-relaxed text-slate-600 text-sm md:text-base">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              A New Standard for Digital Craftsmanship
            </h2>
            <p>
              Before PJ Solutions, companies had two primary options: hire massive, expensive agencies that take months to output basic prototypes, or hire cheap freelance developers which often results in fragile, un-optimized codebases. We knew there had to be a better way.
            </p>
            <p>
              By leveraging custom development agents that instantly compile database schemas, mockups, and deployment configs, we eliminate hundreds of hours of manual boilerplate work. This allows our expert human engineers to focus purely on creating spectacular, custom business logic and elegant user interfaces.
            </p>
            <p>
              The result? Production-ready, fully responsive web applications, native apps, and automated AI agents delivered 10x faster with incredible typography, pixel-precision, and robust cloud configurations.
            </p>
          </div>

          {/* Mission and Vision Grid Column */}
          <div className="grid grid-cols-1 gap-6">
            <Card id="about-mission-card" className="bg-white border-slate-200 p-6 flex gap-4 text-left shadow-xs animate-fadeIn" glowOnHover={false}>
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600 shrink-0">
                <Target className="h-5 w-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900">Our Mission</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  To democratize access to custom enterprise software by combining generative AI speed with top-tier human engineering and modern visual design.
                </p>
              </div>
            </Card>

            <Card id="about-vision-card" className="bg-white border-slate-200 p-6 flex gap-4 text-left shadow-xs animate-fadeIn" glowOnHover={false}>
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600 shrink-0">
                <Eye className="h-5 w-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900">Our Vision</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  To lead the next era of full-stack engineering where human creativity and AI-driven automation collaborate seamlessly to ship secure, world-class products.
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Company Core Values/Beliefs */}
        <div id="about-values-section" className="mb-24 text-center">
          <div className="max-w-3xl mx-auto mb-14 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Our Core Beliefs</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">What Directs Our Decisions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {values.map((val, idx) => (
              <Card id={`about-val-${idx}`} key={idx} className="bg-white border-slate-200 shadow-xs" glowOnHover={true}>
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600 mb-5">
                  {val.icon}
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 mb-2 tracking-tight">{val.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{val.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div id="about-team-section" className="text-center">
          <div className="max-w-3xl mx-auto mb-14 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">The Team</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">The Minds Behind PJ Solutions</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              We are generalists, designers, and systems architects who are highly obsessed with software speed and visual precision.
            </p>
          </div>

          <div id="about-team-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {team.map((member, idx) => (
              <Card id={`team-member-${idx}`} key={idx} className="bg-white border-slate-200 shadow-xs animate-fadeIn" glowOnHover={true}>
                {/* Visual Avatar Placeholder */}
                <div className={`w-full aspect-[4/3] rounded-lg bg-gradient-to-tr ${member.accent} flex items-center justify-center text-white mb-6 border border-slate-100 shadow-inner`}>
                  <div className="flex flex-col items-center gap-1.5 font-display text-center">
                    <span className="text-3xl font-extrabold tracking-widest text-white/95">{member.initials}</span>
                    <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase">PJ SOLUTIONS SPECIALIST</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight">{member.name}</h3>
                  <span className="text-xs font-mono font-medium text-sky-600 uppercase tracking-wide">{member.title}</span>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1.5">{member.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
