"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Showcase", href: "#" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#6b4660]/60 bg-[#0f0a12]/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 md:px-10">
        <div className="flex items-center gap-3 text-[#f2edf3]">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#c0a6c5]/70 bg-[#1a121f] text-base font-semibold tracking-[0.1em] text-[#c0a6c5]">
            D
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[#f2edf3]/85">Demo</span>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#c0a6c5]">Landing Page</span>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#f2edf3] md:flex">
          {links.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative pb-1 transition ${index === 0 ? "text-[#c0a6c5]" : "hover:text-[#c0a6c5]"}`}
            >
              {link.label}
              {index === 0 && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#c0a6c5]" />}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <button className="inline-flex items-center gap-2 rounded-full bg-[#c0a6c5]/80 px-5 py-2 text-sm font-semibold text-[#140e15] transition hover:scale-105 cursor-pointer">
            Start buying
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#6b4660]/60 text-[#f2edf3] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 pb-5 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#f2edf3]">
            {links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                className={`rounded-lg border border-transparent px-3 py-2 transition hover:border-[#6b4660]/60 hover:bg-[#1a121f] ${index === 0 ? "text-[#c0a6c5]" : "hover:text-[#c0a6c5]"}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button className="w-full rounded-full bg-gradient-to-r from-[#c0a6c5] to-[#ac8099] px-5 py-2 text-sm font-semibold text-[#140e15] transition hover:-translate-y-0.5">
            Start buying
          </button>
        </div>
      )}
    </header>
  );
}
