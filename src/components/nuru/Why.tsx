const points = [
  { title: "AI-native systems", body: "Intelligence designed in from the start, not bolted on." },
  { title: "Developer-first tools", body: "A language, an IDE and an assistant that work as one." },
  { title: "Secure foundations", body: "Safety and security at every layer of the stack." },
  { title: "African × global", body: "Rooted in Africa, built for builders everywhere." },
];

export function Why() {
  return (
    <section id="about" className="mx-auto max-w-[1360px] px-6 pb-28">
      <h2 className="max-w-[820px] text-[clamp(32px,4vw,48px)] font-medium leading-[1.1] tracking-[-0.03em]">
        A new dawn for African-led technology.
      </h2>
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((p) => (
          <div key={p.title} className="rounded-[20px] bg-[var(--stone)] p-7">
            <h3 className="text-lg font-medium tracking-[-0.01em]">{p.title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
