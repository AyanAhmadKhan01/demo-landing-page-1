import { ArrowRight, Sparkles, Shield, Zap, Wallet2 } from "lucide-react";
import BrandBar from "./BrandBar";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6 py-16 md:px-12 border-b-1 border-[#c0a6c5]/40">
    
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center gap-8 text-center text-[#f2edf3]">
        <div className="flex w-full items-center justify-center gap-4 text-[#c0a6c5]/70">
          <span className="h-px w-16 bg-[#c0a6c5]/30" />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Build your online identity today
          </div>
          <span className="h-px w-16 bg-[#c0a6c5]/30" />
        </div>

        <h1
          className="font-[var(--font-heading)] text-7xl font-semibold leading-tight max-sm:text-[clamp(2.2rem,8vw,3rem)] max-sm:leading-[1.15] max-sm:text-center "
        >
          Build Your Website Fast
          <br />
         Launch in Days, Not Months
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#e5dbe8]">
         A conversion-focused landing experience built to help startups launch faster.
Clean structure, performance-first code, and polished UI come together to mirror proven layouts while keeping clarity, speed, and dark-mode depth intact.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-full bg-[#c0a6c5] px-5 py-2.5 text-sm font-semibold text-[#140e15] transition hover:scale-105 cursor-pointer">
            Start 
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button className="inline-flex items-center gap-2 rounded-full border border-[#6b4660] bg-[#0f0a12] px-5 py-2.5 text-sm font-semibold text-[#f2edf3] transition hover:scale-105 hover:border-[#c0a6c5]/60 cursor-pointer">
            View features
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 text-[#c0a6c5]">
          {[Shield, Wallet2, Zap].map((Icon, idx) => (
            <span
              key={idx}
              className="inline-flex p-2 items-center justify-center rounded-full border-2 border-t-[#6b4660]/70 border-[rgba(255,255,255,.05)] bg-[#1a121f] shadow-inner shadow-black/30"
            >
              <Icon size={25} aria-hidden="true" />
            </span>
          ))}
        </div>

        <BrandBar />
      </div>
    </section>
  );
}
