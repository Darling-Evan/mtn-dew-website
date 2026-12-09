import SiteImage from "@/components/SiteImage";
import { seeded, seededPercent } from "@/lib/seeded";

type DriftFieldProps = {
  src: string;
  salt: number;
  count?: number;
};

export default function DriftField({ src, salt, count = 8 }: DriftFieldProps) {
  const items = Array.from({ length: count }, (_, i) => ({
    left: seededPercent(i, salt),
    top: seededPercent(i, salt + 1),
    dx: `${seeded(i, salt + 2) * 100 - 50}px`,
    dy: `${seeded(i, salt + 3) * 100 - 50}px`,
    duration: `${seeded(i, salt + 4) * 8 + 12}s`,
    delay: `${i * 2 + seeded(i, salt + 5) * 5}s`,
    spin: i % 2 === 0 ? "360deg" : "-360deg",
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {items.map((item, i) => (
        <div
          key={i}
          className="absolute w-20 h-40 animate-drift"
          style={{
            left: item.left,
            top: item.top,
            animationDuration: item.duration,
            animationDelay: item.delay,
            ["--dx" as string]: item.dx,
            ["--dy" as string]: item.dy,
            ["--spin" as string]: item.spin,
          }}
        >
          <SiteImage src={src} alt="" fill sizes="80px" className="object-contain" />
        </div>
      ))}
    </div>
  );
}
