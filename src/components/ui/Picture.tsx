import type { SiteImage } from "@/data/images";

type PictureProps = {
  image: SiteImage;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

const srcSet = (img: SiteImage, ext: "avif" | "webp") =>
  img.widths.map((w) => `/images/optimized/${img.name}-${w}.${ext} ${w}w`).join(", ");

/** Responsive AVIF/WebP picture with intrinsic dimensions (no layout shift). */
export function Picture({ image, sizes, className, imgClassName, priority = false }: PictureProps) {
  const largest = image.widths[image.widths.length - 1];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(image, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image, "webp")} sizes={sizes} />
      <img
        src={`/images/optimized/${image.name}-${largest}.webp`}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={imgClassName}
      />
    </picture>
  );
}
