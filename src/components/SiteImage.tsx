import Image, { type ImageProps } from "next/image";

export default function SiteImage({ src, alt, ...props }: ImageProps) {
  const resolvedSrc =
    typeof src === "string" && src.startsWith("/") && !src.startsWith("//")
      ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`
      : src;

  return <Image {...props} src={resolvedSrc} alt={alt} />;
}
