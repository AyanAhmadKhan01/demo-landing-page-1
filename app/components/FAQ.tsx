"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What is the purpose of this platform?",
    a: "It provides fast, reliable, and user-friendly tools to help you build, manage, and launch your MVP or product efficiently.",
  },
  {
    q: "How does the system ensure reliability?",
    a: "All operations are built with robust infrastructure, real-time updates, and tested workflows to maintain smooth performance.",
  },
  {
    q: "What features are included?",
    a: "Core features include setup guidance, customizable components, performance monitoring, and analytics dashboards.",
  },
  {
    q: "How is transparency maintained?",
    a: "Clear reporting, real-time status updates, and accessible metrics ensure you always know how your project is progressing.",
  },
  {
    q: "How can I get started?",
    a: "Sign up, select a package, and launch your project with guided support every step of the way.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(faqs[0].q);

  return (
    <section className="relative px-6 py-16 md:px-12">
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-2">
          <span className=" rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
            FAQ
          </span>
          <h3 className="text-3xl md:mt-20 mt-5 font-semibold text-[#f2edf3] md:text-[34px]">Frequently Asked Questions</h3>
          <p className="text-sm text-[#e5dbe8]/80">Stay informed with the most recent reports, market updates, and expert insights.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((item) => {
            const isOpen = open === item.q;
            return (
              <button
                key={item.q}
                onClick={() => setOpen(isOpen ? null : item.q)}
                className="w-full rounded-xl border-2 border-[#1f1625] bg-[#0e0a12] px-4 py-3 text-left text-sm text-[#f2edf3]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span>{item.q}</span>
                  {isOpen ? <Minus className="h-4 w-4 text-[#c0a6c5]" /> : <Plus className="h-4 w-4 text-[#c0a6c5]" />}
                </div>
                <div
                  className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${isOpen ? "max-h-24" : "max-h-0"}`}
                >
                  <p className="mt-2 text-xs text-[#e5dbe8]/80">{item.a}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
