import Image from "next/image";

type LogoProps = {
  tone?: "dark" | "light";
  showWordmark?: boolean;
};

export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return <Image src="/brand/taqnex-mark.png" alt="" width={401} height={436} priority className={className} />;
}

export function Logo({ tone = "dark", showWordmark = true }: LogoProps) {
  const color = tone === "light" ? "text-white" : "text-ink";
  const wordmark = showWordmark ? <span className="font-display text-[1.2rem] font-bold tracking-[-0.03em]">TAQNEX</span> : null;

  return (
    <span className={`flex items-center gap-2 ${color}`}>
      <LogoMark className="h-7 w-auto" />
      {wordmark}
    </span>
  );
}
