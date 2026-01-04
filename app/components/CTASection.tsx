export default function CTASection() {
  return (
    <section className="relative px-6 pb-16 md:px-12">
      <div className="mx-auto w-full max-w-[1400px] overflow-hidden rounded-2xl border-2 border-[#6b4660]/60 bg-[#0e0a12] shadow-2xl shadow-black/50">
        <div className="relative isolate px-6 py-12 md:px-12">
          <div className="relative flex flex-col items-center gap-3 text-center">
            <span className="rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
              Connect
            </span>
            <h3 className="text-3xl font-semibold text-[#f2edf3]">Connect Demo Landing</h3>
            <p className="text-sm text-[#e5dbe8]/80">No credit card required · 7-day free trial</p>
            <div className="mt-3 flex flex-col gap-3 md:flex-row">
              <input
                placeholder="Your email"
                className="h-11 w-64 rounded-full border border-[#1f1625] bg-[#140e15] px-4 text-sm text-[#f2edf3] outline-none focus:border-[#c0a6c5]"
              />
              <button className="rounded-full bg-[#c0a6c5] px-5 py-2 text-sm font-semibold text-[#140e15]">
                Sign up
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
