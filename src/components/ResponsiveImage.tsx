import type { MouseEvent } from "react";
import { imageAssetFor, versionedImageUrl, webpSrcSet } from "../data/images";

type ResponsiveImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  pictureClassName?: string;
  priority?: boolean;
  onClick?: (event: MouseEvent<HTMLImageElement>) => void;
};

export function ResponsiveImage({
  src,
  alt,
  sizes,
  className,
  pictureClassName,
  priority = false,
  onClick,
}: ResponsiveImageProps) {
  const asset = imageAssetFor(src);

  return (
    <picture className={pictureClassName}>
      <source type="image/webp" srcSet={webpSrcSet(asset)} sizes={sizes} />
      <img
        src={versionedImageUrl(asset.src, asset.src)}
        alt={alt}
        width={asset.width}
        height={asset.height}
        sizes={sizes}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        onClick={onClick}
      />
    </picture>
  );
}
