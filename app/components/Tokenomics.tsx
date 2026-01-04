import { PieChart, TrendingUp, ShieldCheck } from "lucide-react";

export default function Tokenomics() {
  return (
    <section className="relative px-6  md:px-12">
      <div className="mx-auto grid w/full max-w-[1400px] items-center gap-10 md:grid-cols-[1fr_1fr]">
        <div className="flex w-full justify-start justify-self-start">
          <img
            src="https://res.cloudinary.com/dt5qoqw6u/image/upload/v1767498258/Design_tools-bro_qjhatz.png"
            alt="Design tools illustration"
            className="w-full max-w-[600px] object-contain"
          />
        </div>

        <div className="space-y-3 justify-self-end text-left">
         <span className="rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
  Design
</span>

<h3 className="text-3xl font-semibold text-[#f2edf3] md:text-[34px] mt-6">
  Clean, Thoughtful Design
</h3>

<p className="max-w-xl text-sm leading-relaxed text-[#e5dbe8]/85">
  Every component is crafted for clarity and usability. Spacing, hierarchy, and visual balance ensure your users focus on what matters, while the interface remains elegant and intuitive.
</p>

<ul className="space-y-2 text-sm text-[#e5dbe8]/65 mt-8">
  <li className="flex items-center gap-2">
    <TrendingUp className="h-4 w-4 text-[#c0a6c5]/80" aria-hidden="true" /> Consistent spacing and alignment
  </li>
  <li className="flex items-center gap-2">
    <ShieldCheck className="h-4 w-4 text-[#c0a6c5]/80" aria-hidden="true" /> Thoughtful visual hierarchy
  </li>
  <li className="flex items-center gap-2">
    <PieChart className="h-4 w-4 text-[#c0a6c5]/80" aria-hidden="true" /> Elegant, readable layouts
  </li>
</ul>

<button className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#c0a6c5]/90 px-5 py-2 text-sm font-semibold text-[#140e15] transition hover:scale-105">
  Explore Design
  <TrendingUp className="h-4 w-4" aria-hidden="true" />
</button>
        </div>
      </div>
    </section>
  );
}
