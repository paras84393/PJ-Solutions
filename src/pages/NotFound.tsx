import React from "react";
import { AlertTriangle, Home } from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";

interface NotFoundProps {
  setActivePage: (page: string) => void;
}

export default function NotFound({ setActivePage }: NotFoundProps) {
  return (
    <div id="not-found-page" className="py-24 md:py-36 bg-slate-50 flex flex-col items-center justify-center text-center">
      <Card id="not-found-card" className="max-w-md bg-white border-slate-200 flex flex-col items-center gap-6" padding="lg">
        <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-sky-50 border border-sky-100 text-sky-600">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">404: Page Missing</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            The module or endpoint you are looking for does not exist on our servers, or it has been migrated under our AI Solutions compilation.
          </p>
        </div>
        <Button
          id="not-found-back-home"
          variant="secondary"
          size="sm"
          icon={<Home className="h-4 w-4" />}
          iconPosition="left"
          onClick={() => {
            setActivePage("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Return to Homepage
        </Button>
      </Card>
    </div>
  );
}
