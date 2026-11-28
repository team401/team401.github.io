import type { PropsWithChildren, ReactNode } from "react";

import RespImage from "./RespImage";

export function HomePage(props: PropsWithChildren<unknown>) {
  return (
    <>
      <RespImage
        src="/img/about/2026teamPhoto.jpg"
        sizes="100vw"
        priority
        intrinsicWidth={5866}
        intrinsicHeight={3300}
      />
      <div className="container" style={{ paddingTop: 0 }}>
        <div className="two-col-layout">
          {props.children}
        </div>
      </div>
    </>
  );
}

export function HomeHeading() {
  return (
    <>
      <h1
        className="typography-h3"
        style={{
          margin: 16,
          fontWeight: 800,
          color: "var(--color-primary)",
          textAlign: "center",
        }}
      >
        FRC Team 401: Copperhead Robotics
      </h1>
      <h2
        className="typography-h4"
        style={{
          color: "var(--color-text-secondary)",
          margin: 8,
          textAlign: "center",
        }}
      >
        &quot;Docendo Discimus&quot; - By Teaching, We Learn.
      </h2>
    </>
  );
}

export function HomeSection({
  children,
  img,
  title,
}: PropsWithChildren<{ img: string; title: ReactNode }>) {
  return (
    <div className="two-col-layout">
      <div className="two-col-img">
        <RespImage src={img} loading="lazy" />
      </div>
      <div className="two-col-content">
        <div className="paper">
          <h3 className="card-title" style={{ color: "var(--color-text-secondary)" }}>
            {title}
          </h3>
          <div className="typography-body1-large">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
