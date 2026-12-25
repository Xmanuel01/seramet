import { Logo } from "./Logo";

const groups = [
  {
    title: "Products",
    links: [
      { label: "Enkai", href: "#enkai" },
      { label: "Nommo", href: "#nommo" },
      { label: "Seramet IDE", href: "#products" },
      { label: "Seramet POS", href: "https://pos.seramet.co.ke/pos-login" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Research", href: "#research" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Enkai docs", href: "https://github.com/Xmanuel01/Enkai/blob/main/docs/README.md" },
      { label: "GitHub", href: "https://github.com/Xmanuel01/Enkai" },
      { label: "Install Enkai", href: "https://github.com/Xmanuel01/Enkai/blob/main/INSTALL.md" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@seramet.ai", href: "mailto:hello@seramet.ai" },
      { label: "Send a message", href: "#contact-form" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-[#ebe9e3] bg-[var(--stone)]">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-6 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            AI systems, developer tools and programming infrastructure. Global · Africa-rooted.
          </p>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="mb-3 text-sm font-medium">{g.title}</h3>
            <ul className="space-y-3">
              {g.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1360px] flex-wrap justify-between gap-3 border-t border-[#e4e2dc] px-6 py-6 text-[13px] text-[#6b6b6b]">
        <span>© 2026 Seramet. All rights reserved.</span>
        <a href="/privacy" className="hover:text-foreground">
          Privacy
        </a>
      </div>
    </footer>
  );
}
