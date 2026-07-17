import React, { useState } from "react";
import { Send, Sparkles, AlertCircle, CheckCircle, Calculator, Clock, DollarSign, Cpu } from "lucide-react";
import Button from "./Button";
import Card from "./Card";

interface EstimatorResult {
  complexity: string;
  estimatedTime: string;
  priceRange: string;
  recommendedArchitecture: string;
  suggestedAIAgents: string[];
  justification: string;
}

interface ContactFormProps {
  initialServiceType?: string;
}

export default function ContactForm({ initialServiceType = "websites" }: ContactFormProps) {
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    serviceType: initialServiceType,
  });

  // Sync prop changes when user navigates with pre-selected service
  React.useEffect(() => {
    if (initialServiceType) {
      setFormData(prev => ({ ...prev, serviceType: initialServiceType }));
    }
  }, [initialServiceType]);
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  // Estimator State
  const [isEstimating, setIsEstimating] = useState(false);
  const [estimateResult, setEstimateResult] = useState<EstimatorResult | null>(null);
  const [estimateError, setEstimateError] = useState<string | null>(null);

  const services = [
    { value: "websites", label: "Custom Websites" },
    { value: "apps", label: "Mobile Apps (iOS & Android)" },
    { value: "agents", label: "AI Agents & Automation" },
    { value: "integration", label: "Software Integration" },
    { value: "consulting", label: "AI & Tech Consulting" },
  ];

  // Validate form
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Invalid email format";
    }
    if (!formData.message.trim()) errors.message = "Project description is required";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit Contact Demo Request
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitSuccess(null);

    try {
      const sanitizedData = {
        name: String(formData.name || ""),
        email: String(formData.email || ""),
        company: String(formData.company || ""),
        phone: String(formData.phone || ""),
        message: String(formData.message || ""),
        serviceType: String(formData.serviceType || ""),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sanitizedData),
      });

      const data = await response.json();
      if (response.ok) {
        setSubmitSuccess(data.message || "Request submitted successfully!");
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          message: "",
          serviceType: "websites",
        });
        setFormErrors({});
      } else {
        setFormErrors({ form: data.error || "Something went wrong." });
      }
    } catch (err) {
      setFormErrors({ form: "Failed to connect to the server. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Run AI Cost Estimation
  const handleEstimate = async () => {
    if (!formData.message.trim()) {
      setFormErrors({ message: "Please describe your project first in the 'Message / Project Description' box to let AI analyze it!" });
      // Scroll to message field
      const el = document.getElementById("contact-message-input");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setIsEstimating(true);
    setEstimateError(null);
    setEstimateResult(null);

    try {
      const response = await fetch("/api/ai/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceType: String(formData.serviceType || ""),
          description: String(formData.message || ""),
          features: ["Scalable database integration", "AI core assistant"]
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setEstimateResult(data);
      } else {
        setEstimateError(data.error || "Estimation failed.");
      }
    } catch (err) {
      setEstimateError("Could not connect to AI estimation service.");
    } finally {
      setIsEstimating(false);
    }
  };

  return (
    <div id="contact-form-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Contact Form Container */}
      <div className="lg:col-span-7">
        <Card id="contact-form-card" className="bg-white border-slate-200 shadow-sm" padding="lg">
          <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight mb-2">Request a Project Demo</h3>
          <p className="text-sm text-slate-500 mb-6">
            Fill out the details below. Our team typically schedules a review call within 24 hours to present custom solutions.
          </p>

          {submitSuccess && (
            <div id="form-success-banner" className="mb-6 p-4 rounded-lg bg-green-50 border border-green-100 text-green-700 text-sm flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <span>{submitSuccess}</span>
            </div>
          )}

          {formErrors.form && (
            <div id="form-error-banner" className="mb-6 p-4 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <span>{formErrors.form}</span>
            </div>
          )}

          <form id="contact-demo-form" onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
            {/* Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-slate-600">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                />
                {formErrors.name && <span className="text-[11px] text-red-500">{formErrors.name}</span>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-xs font-medium text-slate-600">
                  Work Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@company.com"
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                />
                {formErrors.email && <span className="text-[11px] text-red-500">{formErrors.email}</span>}
              </div>
            </div>

            {/* Company and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-company" className="text-xs font-medium text-slate-600">
                  Company Name <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Acme Corp"
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-phone" className="text-xs font-medium text-slate-600">
                  Phone Number <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                />
              </div>
            </div>

            {/* Service Type Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-service-dropdown" className="text-xs font-medium text-slate-600">
                Service Type Interested In
              </label>
              <select
                id="contact-service-dropdown"
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              >
                {services.map((service) => (
                  <option key={service.value} value={service.value}>
                    {service.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Message / Project Description */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="contact-message-input" className="text-xs font-medium text-slate-600">
                  Project Description / Message <span className="text-red-500">*</span>
                </label>
                <span className="text-[10px] font-mono text-slate-400">Be as descriptive as possible</span>
              </div>
              <textarea
                id="contact-message-input"
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Explain what you want to build (e.g. 'I need a mobile app for scheduling dental appointments with an AI chatbot helper...')"
                className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors resize-none animate-fadeIn"
              />
              {formErrors.message && <span className="text-[11px] text-red-500">{formErrors.message}</span>}
            </div>

            {/* Submit & AI Estimator Button Row */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Button
                id="contact-form-submit-btn"
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                icon={<Send className="h-4 w-4" />}
                className="flex-1 md:flex-initial"
              >
                {isSubmitting ? "Submitting..." : "Send Request"}
              </Button>
              <button
                id="contact-ai-estimate-btn"
                type="button"
                onClick={handleEstimate}
                disabled={isEstimating}
                className="flex items-center justify-center gap-2 px-4.5 py-2.5 border border-sky-500/30 hover:border-sky-500/50 bg-sky-600/10 hover:bg-sky-600/20 text-sky-700 hover:text-sky-800 font-medium text-sm rounded-lg transition-all cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4 animate-pulse text-sky-600" />
                <span>{isEstimating ? "AI Analyzing..." : "Generate AI Estimate"}</span>
              </button>
            </div>
          </form>
        </Card>
      </div>

      {/* AI Estimator Outcome Card */}
      <div className="lg:col-span-5 h-full">
        <Card id="ai-estimator-sidebar" className="bg-white border-slate-200 h-full flex flex-col justify-between shadow-sm" padding="lg">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded bg-sky-50 border border-sky-100 text-sky-600">
                <Calculator className="h-4 w-4" />
              </div>
              <h4 className="font-display text-lg font-bold text-slate-900 tracking-tight">Interactive AI Estimate</h4>
            </div>

            {!estimateResult && !isEstimating && !estimateError && (
              <div id="estimator-onboarding" className="flex flex-col gap-4 py-8 text-center items-center justify-center">
                <Sparkles className="h-8 w-8 text-sky-500/40" />
                <div className="flex flex-col gap-1.5 max-w-xs">
                  <p className="text-sm text-slate-700 font-medium">Want instant budget guidance?</p>
                  <p className="text-xs text-slate-400 leading-normal">
                    Describe your software idea in the project description box, select the service type, and click <strong className="text-sky-600 font-medium">Generate AI Estimate</strong> to run full structural analysis.
                  </p>
                </div>
              </div>
            )}

            {isEstimating && (
              <div id="estimator-loading" className="flex flex-col gap-4 py-16 text-center items-center justify-center font-mono text-xs">
                <div className="h-8 w-8 rounded-full border-2 border-sky-500/20 border-t-sky-600 animate-spin" />
                <div className="flex flex-col gap-1.5">
                  <span className="text-sky-600 tracking-wider">PJ_ESTIMATOR_AGENT ONLINE</span>
                  <span className="text-slate-400">Analyzing complexities & compiling architectures...</span>
                </div>
              </div>
            )}

            {estimateError && (
              <div id="estimator-error" className="p-4 rounded bg-red-50 border border-red-100 text-xs text-red-700 flex items-start gap-2.5 my-4">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>{estimateError}</span>
              </div>
            )}

            {estimateResult && (
              <div id="estimator-result-card" className="flex flex-col gap-5 animate-fade-in">
                {/* Visual badges */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-left">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Timeframe</span>
                    <div className="flex items-center gap-1.5 text-slate-800 font-medium text-sm">
                      <Clock className="h-4 w-4 text-sky-600" />
                      <span>{estimateResult.estimatedTime}</span>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-left">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Est. Budget</span>
                    <div className="flex items-center gap-1.5 text-slate-800 font-medium text-sm">
                      <DollarSign className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-600 font-bold">{estimateResult.priceRange}</span>
                    </div>
                  </div>
                </div>

                {/* Complexity & Justification */}
                <div className="flex flex-col gap-1.5 bg-slate-50/50 border border-slate-200/80 p-3.5 rounded-lg text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400 uppercase">Project Complexity</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-sky-50 border border-sky-100 text-sky-600 uppercase">
                      {estimateResult.complexity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal mt-1.5">{estimateResult.justification}</p>
                </div>

                {/* Architecture Recommendation */}
                <div className="flex flex-col gap-1 text-left">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Recommended Architecture</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{estimateResult.recommendedArchitecture}</p>
                </div>

                {/* Suggested AI Agents */}
                <div className="flex flex-col gap-2 text-left">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Suggested AI Automations</span>
                  <div className="flex flex-col gap-1.5">
                    {estimateResult.suggestedAIAgents.map((agent, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-sky-50/30 border border-sky-100/50 p-2 rounded text-xs">
                        <Cpu className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                        <span className="text-slate-600 leading-normal">{agent}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-4 mt-6">
            <p className="text-[10px] font-mono text-slate-400 leading-relaxed text-left">
              *Estimates are calculated server-side using Gemini 3.5. These prices are advisory. A formal, legally binding fixed proposal is delivered post-discovery.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
