import { BarChart3, ShieldCheck } from "lucide-react";

export default function Analytics() {
  return (
    <section className="relative px-6 py-16 md:px-12">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-3">
          <span className=" rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
           More Clicks
          </span>
          <h3 className="text-3xl font-semibold text-[#f2edf3] md:text-[34px] mt-6">Insights & Analytics</h3>
          <p className="max-w-xl text-sm leading-relaxed text-[#e5dbe8]/85">
            Track key metrics, performance trends, and user engagement in one clean view.  
  Get actionable insights with dashboards designed for clarity and fast decision-making.
          </p>
          <ul className="space-y-2 text-sm text-[#e5dbe8]/60 mt-12">
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#c0a6c5]/70" /> Monitor growth and adoption</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#c0a6c5]/70" /> Analyze trends and performance</li>
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#c0a6c5]/70" /> Identify opportunities and bottlenecks</li>
          </ul>
        <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#c0a6c5]/90 px-5 py-2 text-sm font-semibold text-[#140e15] transition hover:scale-105 cursor-pointer">
  View Dashboard
  <BarChart3 className="h-4 w-4" aria-hidden="true" />
</button>
        </div>

      <img src="https://res.cloudinary.com/dt5qoqw6u/image/upload/v1767497555/Business_analytics-bro_thxxyi.png" alt="more clicks" />
      </div>
    </section>
  );
}
