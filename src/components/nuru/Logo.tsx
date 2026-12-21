export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/brand/seramet-mark-light.png"
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 object-contain"
      />
      <span className="text-lg font-semibold tracking-tight text-foreground">Seramet</span>
    </div>
  );
}
