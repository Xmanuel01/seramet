const rows = [
  { title: "Performance experiments", tag: "Enkai · Active" },
  { title: "Memory optimisation", tag: "Runtime" },
  { title: "AI-specialised language design", tag: "Language" },
  { title: "Security-focused development", tag: "Safety" },
];

export function Research() {
  return (
    <section id="research" className="mx-auto max-w-[1360px] px-6 py-28">
      <h2 className="mb-6 text-[32px] font-medium tracking-[-0.02em]">Research</h2>
      <ul className="border-t border-border">
        {rows.map((r) => (
          <li
            key={r.title}
            className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-b border-border px-2 py-6 transition-colors hover:bg-[#f3f2ee]"
          >
            <span className="text-xl font-medium">{r.title}</span>
            <span className="text-sm text-muted-foreground">{r.tag}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-[#6e6e6e]">Benchmarks will be published as Enkai matures.</p>
    </section>
  );
}
