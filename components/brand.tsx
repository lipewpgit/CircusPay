import Image from "next/image";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? "brand-compact" : ""}`}>
      <Image src="/zuptos-logo.png" width={54} height={54} alt="Zuptos" priority />
      <span><strong>Zuptos</strong></span>
    </div>
  );
}
