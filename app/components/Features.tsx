import { ArrowUpRight, LineChart, Lock, Shield, Sparkles, Wallet } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Fortified access",
    description: "Granular roles, protected flows, and frictionless verification.",
  },
  {
    icon: Wallet,
    title: "Smart payments",
    description: "Billing that feels invisible—track, retry, and route automatically.",
  },
  {
    icon: LineChart,
    title: "Clarity in metrics",
    description: "Full-funnel insight with live health indicators and anomalies flagged.",
  },
  {
    icon: Lock,
    title: "Privacy by design",
    description: "Encryption at rest and in transit with audit-ready trails built in.",
  },
  {
    icon: Sparkles,
    title: "Tailored polish",
    description: "Customizable theming, subtle motion, and adaptable components.",
  },
  {
    icon: ArrowUpRight,
    title: "Launch velocity",
    description: "Opinionated defaults so you can ship faster without cutting corners.",
  },
];

export default function Features() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-20 md:px-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#6b4660]/35 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(192,166,197,0.08),transparent_45%),radial-gradient(circle_at_80%_50%,rgba(172,128,153,0.06),transparent_50%)]" />

      <div className="relative mx-auto flex w-full max-w-[1500px] flex-col gap-12">
        <div className="max-w-3xl space-y-4 text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
            Capabilities
          </p>
          <h2 className="font-[var(--font-heading)] text-4xl font-extrabold leading-tight text-[#f2edf3] md:text-5xl">
            Built to mirror the sharp, glowing feel of the reference—using your palette end-to-end.
          </h2>
          <p className="text-base leading-relaxed text-[#e5dbe8]">
            Each card carries a soft glow, crisp borders, and compact copy so the section reads cleanly on both desktop
            and mobile.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-[#6b4660]/60 bg-[#1a121f] p-6 shadow-xl shadow-black/30 transition hover:-translate-y-1 hover:border-[#c0a6c5]/70"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c0a6c5] to-transparent opacity-70" />
              <div className="absolute inset-x-6 bottom-0 h-24 rounded-full bg-gradient-to-t from-[#6b4660]/35 via-transparent to-transparent blur-2xl" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#c0a6c5]/10 text-[#c0a6c5] shadow-inner shadow-[#c0a6c5]/30">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="relative mt-4 space-y-2">
                <p className="text-lg font-semibold text-[#f2edf3]">{feature.title}</p>
                <p className="text-sm text-[#e5dbe8]/85">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
