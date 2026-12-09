import Image, { type ImageProps } from "next/image";
import { siteAssetPath } from "@/lib/site";

export default function SiteImage({ src, alt, ...props }: ImageProps) {
  const resolvedSrc = typeof src === "string" ? siteAssetPath(src) : src;

  return <Image {...props} src={resolvedSrc} alt={alt} />;
}
