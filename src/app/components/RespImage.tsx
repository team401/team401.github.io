import imageMetadata from "../../generated/image-metadata";

type ImageProps = {
  src: string;
  alt?: string;
  loading?: "eager" | "lazy";
  sizes?: string;
  priority?: boolean;
  height?: string;
  width?: string;
  intrinsicHeight?: number;
  intrinsicWidth?: number;
};

type ImageMetadata = {
  width: number;
  height: number;
  widths: readonly number[];
};

const metadata = imageMetadata as Record<string, ImageMetadata>;

function optimizedUrl(src: string, width: number, format: "avif" | "webp") {
  return `/_optimized${src}/${width}.${format}`;
}

function nearestWidth(widths: readonly number[], requested: number) {
  return widths.find((width) => width >= requested) ?? widths.at(-1)!;
}

export function transformedImage(src: string, width: number) {
  const image = metadata[src];
  return image
    ? optimizedUrl(src, nearestWidth(image.widths, width), "webp")
    : src;
}

function sourceSet(
  src: string,
  widths: readonly number[],
  format: "avif" | "webp"
) {
  return widths
    .map((width) => `${optimizedUrl(src, width, format)} ${width}w`)
    .join(", ");
}

export default function RespImage(props: ImageProps) {
  const image = metadata[props.src];
  const sizes = props.sizes ?? "(max-width: 900px) 100vw, 50vw";
  const width = props.intrinsicWidth ?? image?.width;
  const height = props.intrinsicHeight ?? image?.height;
  const img = (
    <img
      alt={props.alt ?? ""}
      src={image ? transformedImage(props.src, 1200) : props.src}
      srcSet={image ? sourceSet(props.src, image.widths, "webp") : undefined}
      width={width}
      height={height}
      sizes={sizes}
      style={{
        width: props.width ?? "100%",
        height: props.height ?? "auto",
        display: "block",
        maxWidth: "100%",
      }}
      loading={props.priority ? "eager" : (props.loading ?? "lazy")}
      fetchPriority={props.priority ? "high" : undefined}
      decoding="async"
    />
  );

  if (!image) return img;

  return (
    <picture>
      <source
        type="image/avif"
        srcSet={sourceSet(props.src, image.widths, "avif")}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={sourceSet(props.src, image.widths, "webp")}
        sizes={sizes}
      />
      {img}
    </picture>
  );
}
