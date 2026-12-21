import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Products", href: "#products" },
  { label: "Enkai", href: "#enkai" },
  { label: "Nommo", href: "#nommo" },
  { label: "Research", href: "#research" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact-form" },
];

const POS_URL = "https://pos.seramet.co.ke/pos-login";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-6 py-3.5">
        <a href="#top" aria-label="Seramet home">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={POS_URL}
            className="rounded-full px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
          >
            Open POS
          </a>
          <a
            href="#enkai"
            className="rounded-full bg-foreground px-[18px] py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Explore Enkai
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center rounded-full text-foreground hover:bg-secondary lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-[1360px] flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base text-foreground hover:bg-secondary"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={POS_URL}
                onClick={() => setOpen(false)}
                className="rounded-full border border-input px-4 py-3 text-center text-sm"
              >
                Open POS
              </a>
              <a
                href="#enkai"
                onClick={() => setOpen(false)}
                className="rounded-full bg-foreground px-4 py-3 text-center text-sm font-medium text-background"
              >
                Explore Enkai
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
