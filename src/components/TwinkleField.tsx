import { seeded, seededPercent } from "@/lib/seeded";

type TwinkleFieldProps = {
  count: number;
  salt: number;
  className?: string;
  minSize?: number;
  maxSize?: number;
  clipPath?: string;
  glow?: string;
  variant?: "twinkle" | "rise" | "shoot";
};

const motionClass = {
  twinkle: "animate-twinkle",
  rise: "animate-rise",
  shoot: "animate-shoot",
} as const;

export default function TwinkleField({
  count,
  salt,
  className = "bg-white",
  minSize = 2,
  maxSize = 4,
  clipPath,
  glow,
  variant = "twinkle",
}: TwinkleFieldProps) {
  const dots = Array.from({ length: count }, (_, i) => ({
    left: seededPercent(i, salt),
    top: seededPercent(i, salt + 1),
    size: minSize + seeded(i, salt + 2) * (maxSize - minSize),
    delay: `${seeded(i, salt + 3) * 4}s`,
    duration: `${2.5 + seeded(i, salt + 4) * 3.5}s`,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {dots.map((dot, i) => (
        <span
          key={i}
          className={`absolute ${clipPath ? "" : "rounded-full"} ${motionClass[variant]} ${className}`}
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animationDelay: dot.delay,
            animationDuration: dot.duration,
            clipPath,
            boxShadow: glow,
          }}
        />
      ))}
    </div>
  );
}
