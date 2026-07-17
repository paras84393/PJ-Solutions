import React from "react";
import { Check, ArrowRight } from "lucide-react";
import Card from "./Card";
import Button from "./Button";

interface ServiceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  ctaText?: string;
  onCtaClick?: () => void;
  key?: React.Key;
}

export default function ServiceCard({
  id,
  icon,
  title,
  description,
  features,
  ctaText = "Get Proposal",
  onCtaClick,
}: ServiceCardProps) {
  return (
    <Card id={`service-card-${id}`} className="flex flex-col h-full bg-white border-slate-200" glowOnHover={true}>
      {/* Icon header */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 border border-sky-100 text-sky-600 mb-6 shrink-0">
        {icon}
      </div>

      {/* Text details */}
      <div className="flex-1 flex flex-col gap-3">
        <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{description}</p>

        {/* Feature bullets */}
        <div className="flex flex-col gap-2.5 my-4">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-left">
              <Check className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
              <span className="text-xs text-slate-600 leading-relaxed">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-slate-100">
        <Button
          id={`service-card-cta-${id}`}
          variant="outline"
          size="sm"
          className="w-full text-xs font-mono tracking-wider uppercase group hover:bg-sky-600 hover:text-white hover:border-sky-500"
          onClick={onCtaClick}
          icon={<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />}
        >
          {ctaText}
        </Button>
      </div>
    </Card>
  );
}
