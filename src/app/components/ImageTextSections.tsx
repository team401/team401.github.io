import type { PropsWithChildren, ReactNode } from "react";

import RespImage from "./RespImage";
import StyledButton from "./StyledButton";

export function ImageTextGrid(props: PropsWithChildren<unknown>) {
  return (
    <div className="row-spaced">
      {props.children}
    </div>
  );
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
      <div className="two-col-layout" style={{ paddingTop: 20 }}>
        <div className="two-col-img" style={{ textAlign: "center" }}>
          <a href={link} target="_blank" rel="noopener noreferrer">
            <RespImage src={img} loading={loading} />
          </a>
        </div>
        <div className="two-col-content">
          <div className="card robot-card">
            <div className="card-content">
              <h3 className="card-title" style={{ color: "var(--color-text-secondary)" }}>
                {title}
              </h3>
              <div className="typography-body1-large">
                {children}
              </div>
            </div>
            <div className="card-actions">
              <div className="card-actions-inner">
                <StyledButton link={link} title={actionTitle} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="two-col-layout">
      <div className="two-col-img">
        <RespImage src={img} loading={loading} />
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
