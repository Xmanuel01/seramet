export function CTA() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 pb-28">
      <div className="rounded-[28px] bg-[var(--forest)] px-10 py-[88px] text-center text-white">
        <h2 className="text-[clamp(32px,4vw,52px)] font-medium tracking-[-0.03em] text-white">
          Start building with Enkai.
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#enkai"
            className="rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-[var(--forest)] hover:opacity-90"
          >
            Explore Enkai
          </a>
          <a
            href="#contact-form"
            className="rounded-full border border-[#4f7a68] px-6 py-[13px] text-[15px] font-medium text-white hover:bg-white/5"
          >
            Join waitlist
          </a>
        </div>
      </div>
    </section>
  );
}
