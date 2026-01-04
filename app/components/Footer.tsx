import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-[#1f1625] bg-[#0b080e] px-6 py-8 text-xs text-[#e5dbe8]/70 md:px-12">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 text-[#f2edf3]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#c0a6c5]/70 bg-[#1a121f] text-[11px] font-semibold tracking-[0.14em] text-[#c0a6c5]">
            D
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f2edf3]/85">Demo</span>
        </div>
        <div className="flex flex-wrap gap-4 text-[11px] uppercase tracking-[0.14em]">
          <span>Product</span>
          <span>Company</span>
          <span>Resources</span>
          <span>Legal</span>
        </div>
        <div className="flex gap-3 text-[#f2edf3]/70">
          <span>© 2026</span>
          <span>Security</span>
          <span>Terms</span>
        </div>
      </div>
        <Link href="https://storyset.com/online" className="flex justify-center opacity-30 text-sm text-center mr-15">Online illustrations by Storyset</Link>
    </footer>
  );
}
