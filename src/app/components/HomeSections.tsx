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
      <div className="container home-page">
        <div className="grid g-home">{props.children}</div>
      </div>
    </>
  );
}

export function HomeHeading() {
  return (
    <div className="span-12">
      <h1 className="t-h3 home-title">
        FRC Team 401: Copperhead Robotics
      </h1>
      <h1 className="t-h4 home-tagline">
        &quot;Docendo Discimus&quot; - By Teaching, We Learn.
      </h1>
    </div>
  );
}

export function HomeSection({
  children,
  img,
  title,
}: PropsWithChildren<{ img: string; title: ReactNode }>) {
  return (
    <div className="grid g-section">
      <div className="half section__media">
        <RespImage src={img} loading="eager" />
      </div>
      <div className="half">
        <div className="paper">
          <h1 className="t-h4 section__title">{title}</h1>
          <div className="t-body1 t-body1--large rich home-section__text">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
