export function Hero() {
  return (
    <div className="border-b border-[#ebe9e3] bg-[var(--stone)]">
      <section
        id="top"
        className="mx-auto max-w-[1100px] px-6 pt-24 pb-24 text-center sm:pt-32 sm:pb-28"
      >
        <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e4e2dc] bg-white px-4 py-2 text-sm text-[#3d3d3d]">
          <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
          Enkai developer preview is live
        </p>
        <h1 className="text-[clamp(44px,7vw,88px)] font-medium leading-[1.02] tracking-[-0.035em] text-foreground">
          Seramet builds intelligence for a new era.
        </h1>
        <p className="mx-auto mt-7 max-w-[620px] text-lg leading-relaxed text-muted-foreground sm:text-[19px]">
          AI systems, developer tools and programming infrastructure, built in Africa for the world.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#enkai"
            className="rounded-full bg-foreground px-6 py-3.5 text-[15px] font-medium text-background transition-opacity hover:opacity-85"
          >
            Explore Enkai
          </a>
          <a
            href="#products"
            className="rounded-full border border-input bg-white px-6 py-[13px] text-[15px] font-medium text-foreground transition-colors hover:bg-[#fbfaf8]"
          >
            View products
          </a>
        </div>
      </section>
    </div>
  );
}
