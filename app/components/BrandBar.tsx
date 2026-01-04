const brands = ["Sitemark", "Penta", "Network", "Nextmove", "Bordic"];

export default function BrandBar() {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-4xl flex-wrap items-center justify-center gap-6 text-sm font-semibold text-[#e5dbe8] opacity-80">
      {brands.map((brand) => (
        <div
          key={brand}
          className="inline-flex items-center gap-2 rounded-full  px-5 py-2 text-[#f2edf3]/35 shadow-inner shadow-black/90"
        >
          <span className="h-2 w-2 rounded-full bg-[#c0a6c5]/80" />
          {brand}
        </div>
      ))}
    </div>
  );
}
