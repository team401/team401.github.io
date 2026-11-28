type imgProps = {
  src: string;
  loading?: "eager" | "lazy";
  sizes?: string;
  priority?: boolean;
  height?: string;
  width?: string;
};

export function transformedImage(src: string, width: number) {
  if (process.env.NODE_ENV !== "production") {
    return src;
  }

  const separator = src.startsWith("/") ? "" : "/";
  return `/cdn-cgi/image/format=auto,fit=scale-down,quality=85,width=${width}${separator}${src}`;
}

const responsiveWidths = [320, 480, 640, 768, 960, 1200, 1600, 2048];

export default function RespImage(props: imgProps) {
  return (
    <img
      alt=""
      src={transformedImage(props.src, 1200)}
      srcSet={responsiveWidths
        .map((width) => `${transformedImage(props.src, width)} ${width}w`)
        .join(", ")}
      sizes={props.sizes ?? "(max-width: 900px) 100vw, 50vw"}
      style={{
        width: props.width ?? "100%",
        height: props.height ?? "auto",
        display: "block",
        maxWidth: "100%",
      }}
      loading={props.priority ? "eager" : props.loading}
      fetchPriority={props.priority ? "high" : undefined}
      decoding="async"
    />
  );
}
