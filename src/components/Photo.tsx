import { photos } from "@/lib/photos";

export function Photo({
  id,
  priority = false,
  sizes = "100vw",
  className,
}: {
  id: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const photo = photos[id];
  if (!photo) return null;
  const base = `/photos/${photo.file}`;
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${base}-800.webp 800w, ${base}-1400.webp 1400w`}
        sizes={sizes}
      />
      <img
        src={`${base}-1400.jpg`}
        srcSet={`${base}-800.jpg 800w, ${base}-1400.jpg 1400w`}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
