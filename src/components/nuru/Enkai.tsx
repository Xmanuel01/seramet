export function Enkai() {
  return (
    <section id="enkai" className="bg-[var(--sage)]">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-14 px-6 py-28">
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="text-sm text-muted-foreground">Enkai</p>
          <h2 className="mt-3 text-[clamp(36px,4.5vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
            A language built for the AI era.
          </h2>
          <p className="mt-6 max-w-[480px] text-lg leading-relaxed text-muted-foreground">
            Fast, safe and designed for AI workflows from the first line. Now in developer preview.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://github.com/Xmanuel01/Enkai/blob/main/docs/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-[22px] py-3.5 text-[15px] font-medium text-background hover:opacity-85"
            >
              Read documentation
            </a>
            <a
              href="https://github.com/Xmanuel01/Enkai"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#cfd8ca] bg-white px-[22px] py-[13px] text-[15px] font-medium hover:bg-[#fbfcfa]"
            >
              View GitHub
            </a>
            <a
              href="https://github.com/Xmanuel01/Enkai/blob/main/INSTALL.md"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#cfd8ca] bg-white px-[22px] py-[13px] text-[15px] font-medium hover:bg-[#fbfcfa]"
            >
              Install Enkai
            </a>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_520px] overflow-x-auto rounded-[20px] bg-[#0f1a13] p-7 font-mono text-sm leading-[1.8] text-[#e8e8e8] shadow-[0_30px_60px_-30px_rgba(15,26,19,0.55)]">
          <div className="text-[#8a8a8a]">// main.enkai</div>
          <div>
            <span className="text-[#9ecbff]">start</span> main ::
          </div>
          <div>
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#9ecbff]">let</span> message :={" "}
            <span className="text-[#f2c98a]">"Build with Enkai"</span>
          </div>
          <div>&nbsp;&nbsp;&nbsp;&nbsp;print(message)</div>
          <div>::</div>
          <div className="mt-5 text-[#8a8a8a]">$ enkai build main.enkai</div>
          <div className="text-[#b5e3a1]">✓ compiled · 0 errors</div>
        </div>
      </div>
    </section>
  );
}
