import React, { useState, useRef, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Bot, Send, Sparkles, Cpu, Minimize2, MessageSquare } from "lucide-react";
import ContactForm from "../components/ContactForm";
import Card from "../components/Card";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}

interface ContactProps {
  selectedServiceType?: string;
}

export default function Contact({ selectedServiceType = "websites" }: ContactProps) {
  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Hello! I'm PJ, your Lead AI Consultant. Ask me anything about custom websites, mobile apps, or custom AI agents you want to build. What are your software goals?"
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll chatbot to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isChatLoading]);

  // Send message to Gemini chat api
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || isChatLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: chatMessage
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setChatMessage("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: String(userMsg.text || ""),
          history: chatHistory.map(m => ({
            role: String(m.role || ""),
            text: String(m.text || "")
          }))
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setChatHistory((prev) => [
          ...prev,
          {
            id: `model-${Date.now()}`,
            role: "model",
            text: data.reply
          }
        ]);
      } else {
        setChatHistory((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "model",
            text: "I encountered a minor system interruption. Let's try sending that message again!"
          }
        ]);
      }
    } catch (err) {
      setChatHistory((prev) => [
        ...prev,
        {
          id: `err-net-${Date.now()}`,
          role: "model",
          text: "My network connection seems interrupted. Let's make sure we are online and try again!"
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div id="contact-page-container" className="py-16 md:py-24 bg-slate-50 text-left relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 flex flex-col gap-4">
          <span className="text-xs font-mono tracking-widest text-sky-600 uppercase">Connect</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-950 tracking-tight leading-tight">
            Let&apos;s Build Something <br />
            <span className="text-sky-600 text-glow-accent">
              Incredible Together
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 leading-relaxed">
            Ready to deploy enterprise-grade AI software? Fill out our structured demo request form or chat in real-time with PJ, our AI consultant.
          </p>
        </div>

        {/* Info Grid (4 cards: Email, Phone, Office, Response SLA) */}
        <div id="contact-info-grid" className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card id="info-card-email" className="bg-white border-slate-200 flex flex-col gap-3" glowOnHover={true}>
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600">
              <Mail className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Email Us Directly</span>
              <a href="mailto:solutions@pj.solutions" className="text-sm font-bold text-slate-900 hover:text-sky-600 transition-colors mt-1">
                solutions@pj.solutions
              </a>
            </div>
          </Card>

          <Card id="info-card-phone" className="bg-white border-slate-200 flex flex-col gap-3" glowOnHover={true}>
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600">
              <Phone className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Call Toll-Free</span>
              <a href="tel:+18005550199" className="text-sm font-bold text-slate-900 hover:text-sky-600 transition-colors mt-1">
                +1 (800) 555-0199
              </a>
            </div>
          </Card>

          <Card id="info-card-address" className="bg-white border-slate-200 flex flex-col gap-3" glowOnHover={true}>
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600">
              <MapPin className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Headquarters</span>
              <span className="text-sm font-bold text-slate-900 mt-1 leading-normal">
                Sunnyvale, Silicon Valley, CA
              </span>
            </div>
          </Card>

          <Card id="info-card-clock" className="bg-white border-slate-200 flex flex-col gap-3" glowOnHover={true}>
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-sky-50 border border-sky-100 text-sky-600">
              <Clock className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Response SLA</span>
              <span className="text-sm font-bold text-slate-900 mt-1 leading-normal">
                Guaranteed under 24 hours
              </span>
            </div>
          </Card>
        </div>

        {/* Primary Contact Form Component (left form, right estimator) */}
        <ContactForm initialServiceType={selectedServiceType} />

        {/* Map Placeholder Block (Optional requirement) */}
        <div id="contact-map-block" className="mt-16">
          <Card id="map-placeholder-card" className="bg-white border-slate-200 p-0 overflow-hidden" glowOnHover={false}>
            <div className="w-full h-48 bg-slate-50 flex flex-col items-center justify-center gap-2 text-center p-6 border-b border-slate-100">
              <MapPin className="h-8 w-8 text-sky-500/30 animate-pulse" />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Interactive Office Map</span>
                <span className="text-xs text-slate-400">440 N Wolfe Rd, Sunnyvale, CA 94085</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Floating Interactive Chat Widget (Lead Consultant PJ) */}
      <div id="floating-chat-container" className="fixed bottom-6 right-6 z-50">
        {!isChatOpen ? (
          <button
            id="chat-toggle-open-btn"
            onClick={() => setIsChatOpen(true)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-600 hover:bg-sky-500 text-white shadow-xl shadow-sky-100 border border-sky-500 active:scale-95 transition-transform duration-300 cursor-pointer"
            aria-label="Open AI Consultant Chat"
          >
            <MessageSquare className="h-6 w-6" />
          </button>
        ) : (
          <div
            id="chat-expanded-box"
            className="w-80 sm:w-96 h-[450px] rounded-2xl bg-white border border-slate-250 shadow-2xl shadow-slate-200/50 flex flex-col overflow-hidden animate-fade-in"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-sky-50 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 border border-sky-200 text-sky-700">
                  <Bot className="h-4.5 w-4.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-900 tracking-wide">PJ (AI Consultant)</span>
                  <span className="text-[9px] font-mono text-emerald-600 flex items-center gap-1 font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    ONLINE &bull; GEMINI 3.5
                  </span>
                </div>
              </div>
              <button
                id="chat-toggle-close-btn"
                onClick={() => setIsChatOpen(false)}
                className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                aria-label="Close Chat"
              >
                <Minimize2 className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 bg-slate-50/50">
              {chatHistory.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col gap-1 max-w-[85%] text-left ${
                      isUser ? "self-end items-end" : "self-start items-start"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-slate-400">
                      {isUser ? "YOU" : "PJ SOLUTIONS"}
                    </span>
                    <div
                      className={`p-3 rounded-xl text-xs leading-relaxed ${
                        isUser
                          ? "bg-sky-600 text-white rounded-tr-none"
                          : "bg-white border border-slate-200 text-slate-800 rounded-tl-none whitespace-pre-line shadow-xs"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isChatLoading && (
                <div className="flex flex-col gap-1 max-w-[85%] self-start items-start">
                  <span className="text-[9px] font-mono text-slate-400">PJ SOLUTIONS</span>
                  <div className="p-3 rounded-xl rounded-tl-none bg-white border border-slate-200 flex items-center gap-1.5 shadow-xs">
                    <div className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-bounce" />
                    <div className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-bounce [animation-delay:0.2s]" />
                    <div className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSendChatMessage} className="p-3 border-t border-slate-200 bg-white flex gap-2">
              <input
                id="chatbot-msg-input"
                type="text"
                required
                value={chatMessage}
                disabled={isChatLoading}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Ask PJ: 'Suggest a CRM integration...'"
                className="flex-1 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500"
              />
              <button
                id="chatbot-msg-submit"
                type="submit"
                disabled={!chatMessage.trim() || isChatLoading}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 hover:bg-sky-500 text-white disabled:opacity-50 transition-all cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
