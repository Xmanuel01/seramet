import type { ReactNode } from "react";

type Item = {
  href?: string;
  label: string;
  title: string;
  art: ReactNode;
  bg: string;
  ratio: string;
  wide?: boolean;
};

const items: Item[] = [
  {
    href: "#enkai",
    label: "Language · Live",
    title: "Enkai — a programming language for speed, safety and AI workflows",
    bg: "bg-[#e6ede2]",
    ratio: "aspect-[16/9]",
    wide: true,
    art: (
      <>
        <div
          aria-hidden="true"
          className="absolute -right-[12%] -bottom-[38%] aspect-square w-[62%] rounded-full bg-[#d4e1cd]"
        />
        <div
          aria-hidden="true"
          className="absolute right-[1%] -bottom-[16%] aspect-square w-[36%] rounded-full bg-[#c2d5b9]"
        />
        <div className="lift-art relative font-mono text-[clamp(48px,7vw,96px)] tracking-[-0.04em] text-[#1f3d2b]">
          enkai_
        </div>
      </>
    ),
  },
  {
    href: "#nommo",
    label: "AI system · Coming soon",
    title: "Nommo",
    bg: "bg-[#efe8dc]",
    ratio: "aspect-[4/5]",
    art: (
      <svg className="lift-art w-[60%]" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="#e5d9c6" />
        <circle cx="50" cy="50" r="30" fill="#d9c8ad" />
        <circle cx="50" cy="50" r="18" fill="#c9b18e" />
        <circle cx="50" cy="50" r="4" fill="#6b4a24" />
      </svg>
    ),
  },
  {
    label: "Developer tool · In development",
    title: "Seramet IDE",
    bg: "bg-[#dfe5f0]",
    ratio: "aspect-[4/3]",
    art: (
      <div
        aria-hidden="true"
        className="lift-art flex w-[70%] flex-col gap-2 rounded-xl bg-white p-4 shadow-[0_12px_28px_-12px_rgba(36,54,92,0.35)]"
      >
        <div className="h-2 w-[40%] rounded bg-[#c6cfe0]" />
        <div className="h-2 w-[75%] rounded bg-[#dde3ee]" />
        <div className="h-2 w-[60%] rounded bg-[#dde3ee]" />
        <div className="h-2 w-[30%] rounded bg-[#24365c]" />
      </div>
    ),
  },
  {
    href: "https://pos.seramet.co.ke/pos-login",
    label: "Business · Live",
    title: "Seramet POS",
    bg: "bg-[#efe2df]",
    ratio: "aspect-[4/3]",
    wide: true,
    art: (
      <div
        aria-hidden="true"
        className="lift-art flex w-[52%] max-w-[300px] flex-col gap-1.5 rounded-[10px] bg-white p-4 font-mono text-xs text-[#5c2a22] shadow-[0_12px_28px_-12px_rgba(92,42,34,0.35)]"
      >
        <div className="flex justify-between">
          <span>KOT</span>
          <span>#0421</span>
        </div>
        <div className="border-t border-[#e3cfcb]" />
        <div className="flex justify-between">
          <span>Bill</span>
          <span>Paid</span>
        </div>
      </div>
    ),
  },
];

export function Products() {
  return (
    <section id="products" className="mx-auto max-w-[1360px] px-6 pt-24 pb-28">
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-[32px] font-medium tracking-[-0.02em]">Products</h2>
      </div>
      <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {items.map((it) => {
          const cls = `block min-w-0 ${it.wide ? "md:col-span-2" : ""}`;
          const body = (
            <>
              <div
                className={`lift relative flex items-center justify-center overflow-hidden rounded-3xl ${it.bg} ${it.ratio} md:aspect-auto md:h-[380px] xl:h-[440px]`}
              >
                {it.art}
              </div>
              <div className="px-1 pt-4">
                <div className="text-[13px] text-muted-foreground">{it.label}</div>
                <h3 className="mt-1.5 text-xl font-medium tracking-[-0.01em]">{it.title}</h3>
              </div>
            </>
          );
          // Products without a page yet (Seramet IDE) are shown, not linked.
          return it.href ? (
            <a key={it.title} href={it.href} className={`group ${cls}`}>
              {body}
            </a>
          ) : (
            <div key={it.title} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
    </section>
  );
}
