const articles = [
  {
    title: "Smart Strategies for Building Your MVP Efficiently",
    tag: "Product",
    img: "https://res.cloudinary.com/dt5qoqw6u/image/upload/v1738516863/shspuu0o2mnt6ovm9ivd.jpg",
  },
  {
    title: "Optimizing Workflows with AI and Modern Tools",
    tag: "Productivity",
    img: "https://res.cloudinary.com/dt5qoqw6u/image/upload/v1738517137/hjxgq3gtpx7cfr6k0ygo.jpg",
  },
  {
    title: "Bootstrapping Startups: Lessons from Real Projects",
    tag: "Startup",
    img: "https://res.cloudinary.com/dt5qoqw6u/image/upload/v1748365154/dmt7086b054ek1f2vz5s.jpg",
  },
];


export default function Articles() {
  return (
    <section className="relative px-6 py-16 md:px-12">
      <div className=" mx-auto w-full max-w-[1400px] space-y-8">
        <div className="text-center">
          <span className="rounded-full border border-[#c0a6c5]/40 bg-[#c0a6c5]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#c0a6c5]">
            Our Blog
          </span>
          <h3 className="mt-3 text-3xl font-semibold text-[#f2edf3] md:text-[34px]">Latest Articles</h3>
          <p className="mt-2 text-sm text-[#e5dbe8]/80">Stay informed with market updates, reports, and expert insights.</p>
        </div>

        <div className="grid gap-6 justify-items-center md:grid-cols-3 ">
          {articles.map((article, idx) => (
            <div
              key={article.title}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl  border border-[#c0a6c5]/10 cursor-pointer"
            >
              <img src={article.img} alt={article.title} className="h-146 w-full object-cover" />
              <div className="flex flex-1 flex-col gap-2 p-4">
                <span className="w-fit rounded-full border border-[#c0a6c5]/50 px-2 py-1 text-[11px] uppercase tracking-[0.12em] text-[#c0a6c5]">
                  {article.tag}
                </span>
                <h1 className="text-2xl font-semibold text-[#f2edf3]">{article.title}</h1>
              
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
