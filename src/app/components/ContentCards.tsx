import type { PropsWithChildren, ReactNode } from "react";

import RespImage from "./RespImage";

export function ContentCard({
  children,
  title,
}: PropsWithChildren<{ title: ReactNode }>) {
  return (
    <div className="card card--content">
      <h1 className="t-h4 content-card__title">{title}</h1>
      {children}
    </div>
  );
}

export function ContentCardLead(props: PropsWithChildren<unknown>) {
  return (
    <div className="t-h5 content-lead rich">{props.children}</div>
  );
}

export function ContentCardGrid({
  children,
  padded = false,
}: PropsWithChildren<{ padded?: boolean }>) {
  return (
    <div className={"grid g-content" + (padded ? " g-content--padded" : "")}>
      {children}
    </div>
  );
}

export function ContentCardGridItem({
  children,
  title,
}: PropsWithChildren<{ title: ReactNode }>) {
  return (
    <div className="content-item-outer">
      <div className="content-item">
        <h1 className="t-h5 content-item__title">{title}</h1>
        <div className="t-h6 rich content-item__text">{children}</div>
      </div>
    </div>
  );
}

export function Resource({
  children,
  img,
  link,
  loading,
  title,
}: PropsWithChildren<{
  img?: string;
  link: string;
  loading?: "eager" | "lazy";
  title: ReactNode;
}>) {
  return (
    <div className="resource">
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="resource__title"
      >
        <h1 className="t-h5">{title}</h1>
      </a>
      <div className="t-h6 rich resource__text">{children}</div>
      {img ? (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="resource__image"
        >
          <RespImage
            src={img}
            loading={loading}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </a>
      ) : null}
    </div>
  );
}
