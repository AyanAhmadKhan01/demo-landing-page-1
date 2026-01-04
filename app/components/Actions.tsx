import {
  ArrowRight,
  Settings,
  ShieldCheck,
  Sliders,
  Zap,
  Sparkles,
  LifeBuoy,
  LayoutGrid,
  Wallet2,
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";

const actions = [
  {
    title: "Set Up Quickly",
    description: "Get started without complex configuration or setup.",
    icon: Settings,
  },
  {
    title: "Customize as Needed",
    description: "Adjust features and layout to fit your product.",
    icon: Sliders,
  },
  {
    title: "Go Live",
    description: "Deploy with confidence using production-ready code.",
    icon: Zap,
  },
];

const benefits = [
  {
    title: "Maximum Flexibility",
    desc: "Adapt features, layout, and content to your needs with ease.",
    icon: Settings,
  },
  {
    title: "Fast Performance",
    desc: "Optimized for speed on any device, from mobile to desktop.",
    icon: Zap,
  },
  {
    title: "Reliable Support",
    desc: "We ensure smooth operation and timely updates for your MVP.",
    icon: LifeBuoy,
  },
  {
    title: "Modern Design",
    desc: "A clean, professional interface that impresses users instantly.",
    icon: LayoutGrid,
  },
];


type ActionTitle = (typeof actions)[number]["title"];

function ActionPreview({ title }: { title: ActionTitle }) {
  if (title === "Set Up Quickly") {
    return (
      <div className="mt-auto h-[195px]">
        <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#c0a6c5]">
          <span>Setup</span>
          <span>72%</span>
        </div>
        <div className="h-2 rounded-full border-2 border-[#1f1625] bg-[#0e0a12]">
          <div className="h-2 w-[72%] rounded-full bg-gradient-to-r from-[#c0a6c5] to-[#f2edf3]" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-[10px] text-[#e5dbe8]/80">
          {[{ icon: Wallet2, label: "Pay" }, { icon: BriefcaseBusiness, label: "Work" }, { icon: CheckCircle2, label: "Done" }].map(({ icon: Icon, label }, idx) => (
            <div key={label} className="flex flex-col items-center gap-2 rounded-lg border-2 border-[#1f1625] bg-[#120d17] px-2 py-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1f1625] bg-[#c0a6c5]/15 text-[#c0a6c5]">{idx + 1}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#1f1625] bg-[#0e0a12] text-[#c0a6c5]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (title === "Customize as Needed") {
    return (
      <div className="h-[180px] rounded-xl l border-2 border-[#1f1625] bg-black/20 p-4 mt-auto">
        <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#c0a6c5]">
          <span>UI</span>
          <span>Live</span>
        </div>
        <div className="space-y-3 text-[10px] text-[#e5dbe8]/75">
          <div className="flex items-center justify-between">
            <span className="rounded-full border-2 border-[#1f1625] px-2 py-1">Auto</span>
            <span className="relative inline-flex h-5 w-9 items-center rounded-full border-2 border-[#1f1625] bg-[#1f1625]">
              <span className="absolute left-4 h-4 w-4 rounded-full bg-gradient-to-r from-[#c0a6c5] to-[#f2edf3] shadow-sm shadow-black/50" />
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="rounded-full border-2 border-[#1f1625] px-2 py-1">Space</span>
            <div className="flex flex-1 items-center gap-2 pl-2">
              <div className="h-2 flex-1 rounded-full border-2 border-[#1f1625] bg-[#0e0a12]">
                <div className="h-2 w-[62%] rounded-full bg-gradient-to-r from-[#c0a6c5] to-[#f2edf3]" />
              </div>
              <span className="w-10 rounded-md border-2 border-[#1f1625] bg-[#120d17] px-2 text-right">62</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="rounded-full border-2 border-[#1f1625] px-2 py-1">Hue</span>
            <div className="flex items-center gap-2">
              {["#c0a6c5", "#8bd3dd", "#f5c77f"].map((color) => (
                <span key={color} className="h-6 w-6 rounded-full border-2 border-[#1f1625]" style={{ background: color }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[195px] rounded-xl border-2 border-[#1f1625] bg-black/20 p-4">
    
      <div className="rounded-lg border-2 border-[#1f1625] bg-[#120d17] p-3">
        <div className="flex items-center justify-between text-[9px] text-[#9f8aac]">
          <span>Preview</span>
          <span>18ms</span>
        </div>
        <div className="mt-3 flex items-end gap-1">
          {[36, 24, 48, 30, 60, 20].map((h, idx) => (
            <span
              key={idx}
              className="w-4 rounded-sm border-2 border-[#1f1625] bg-gradient-to-t from-[#1f1625] to-[#c0a6c5]"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>
      <button className="mt-4 inline-flex w-full items-center justify-center gap-2 border-2 border-transparent bg-[#9f8aac] rounded-full px-2 py-2 text-sm font-semibold text-[#0e0a12] transition hover:brightness-110 cursor-pointer">
        Launch
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Actions() {
  return (
    <section className="relative px-6 py-14 md:px-12 bg-[#c0a6c5]/5">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mb-6 flex items-center justify-center">
          <span className="rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
            Built to Scale
          </span>
        </div>
        <div className="text-center text-3xl font-semibold text-[#f2edf3] md:text-[34px] mb-15 ">
          <h1 className="text-5xl">Features designed for clarity</h1>

        <p className="mx-auto max-w-3xl text-center text-sm text-[#e5dbe8]/85 mt-5">
        Every section is carefully structured with responsive layouts, consistent spacing, and a clear visual hierarchy to keep the experience simple and focused.
        </p>
                </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {actions.map((action) => (
            <div
              key={action.title}
              className="relative flex flex-col gap-4 border-2 border-[#1f1625] bg-[#0e0a12] p-12 shadow-2xl shadow-black/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c0a6c5]/15 text-[#c0a6c5]">
                <action.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-semibold text-[#f2edf3] text-3xl">{action.title}</h1>
                <p className="mt-1 text-sm text-[#e5dbe8]/80">{action.description}</p>
              </div>
              <ActionPreview title={action.title} />
            </div>
          ))}
        </div>

        <div className=" grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col gap-1 border-l-2  border-[rgb(255,255,255,.05)] p-8 py-13 text-sm text-[#e5dbe8]/85 "
            >
              <div className="mb-5">
<benefit.icon size={50} aria-hidden="true" />
              </div>
              <div className="flex items-center gap-2 text-[#c0a6c5]">
                <h1 className="text-[#f2edf3] text-xl mb-1">{benefit.title}</h1>
              </div>
              <p className="text-xs text-[#e5dbe8]/75">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
