import type { PropsWithChildren, ReactNode } from "react";

import RespImage from "./RespImage";
import StyledButton from "./StyledButton";

export function ImageTextGrid(props: PropsWithChildren<unknown>) {
  return <div className="grid g-imagetext">{props.children}</div>;
}

export function ImageTextSection({
  actionTitle,
  children,
  img,
  link,
  loading,
  title,
}: PropsWithChildren<{
  actionTitle?: ReactNode;
  img: string;
  link?: string;
  loading?: "eager" | "lazy";
  title: ReactNode;
}>) {
  if (link && actionTitle) {
    return (
      <div className="grid g-section section--card">
        <div className="half section__media">
          <a
            className="section__image-link"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            <RespImage src={img} loading={loading} />
          </a>
        </div>
        <div className="half section__body">
          <div className="card section-card">
            <div className="section-card__content">
              <h1 className="t-h4 section-card__title">{title}</h1>
              <div className="t-body1 section-card__text rich">{children}</div>
            </div>
            <div className="button-wrap">
              <StyledButton link={link} title={actionTitle} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid g-section">
      <div className="half section__media">
        <RespImage src={img} loading={loading} />
      </div>
      <div className="half section__body">
        <div className="paper">
          <h1 className="t-h4 section__title">{title}</h1>
          <div className="t-body1 t-body1--large rich">{children}</div>
        </div>
      </div>
    </div>
  );
}
