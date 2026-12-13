import Image from "next/image";
import { business } from "@/config/business";

// next/image with unoptimized does not prefix basePath, so add it for subpath hosting.
const basePath = "/stag-property-services";

type LogoProps = {
  priority?: boolean;
  className?: string;
  sizes: string;
};

export function Logo({ priority = false, className, sizes }: LogoProps) {
  return (
    <Image
      src={`${basePath}${business.logo.src}`}
      alt={business.logo.alt}
      width={business.logo.width}
      height={business.logo.height}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
