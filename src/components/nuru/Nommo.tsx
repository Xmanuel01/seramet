import { ArrowUp } from "lucide-react";

export function Nommo() {
  return (
    <div className="bg-[#0d0d0d] text-white">
      <section id="nommo" className="mx-auto max-w-[900px] px-6 py-32 text-center">
        <p className="text-sm text-[#a3a3a3]">Nommo · Coming soon</p>
        <h2 className="mt-3 text-[clamp(36px,4.5vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
          Reasoning, research and code, in one conversation.
        </h2>
        <a
          href="#contact-form"
          className="mx-auto mt-12 flex max-w-[680px] items-center gap-3 rounded-[28px] border border-[#333] bg-[#1c1c1c] py-2.5 pr-2.5 pl-6 text-left transition-colors hover:border-[#4a4a4a]"
        >
          <span className="flex-1 text-base text-[#a3a3a3]">Ask Nommo anything</span>
          <span
            className="grid h-11 w-11 place-items-center rounded-full bg-white"
            aria-hidden="true"
          >
            <ArrowUp className="h-[18px] w-[18px] text-[#0d0d0d]" />
          </span>
        </a>
        <p className="mt-4 text-[13px] text-[#a3a3a3]">
          <a href="#contact-form" className="underline underline-offset-4 hover:text-white">
            Join the waitlist
          </a>{" "}
          to get early access.
        </p>
      </section>
    </div>
  );
}
