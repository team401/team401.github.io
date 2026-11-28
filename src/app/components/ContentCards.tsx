import type { PropsWithChildren, ReactNode } from "react";

import RespImage from "./RespImage";

export function ContentCard({
  children,
  title,
}: PropsWithChildren<{ title: ReactNode }>) {
  return (
    <div className="card" style={{ marginBottom: 16, padding: 16 }}>
      <h3
        className="card-title-centered"
        style={{ paddingBottom: 4, textAlign: "center" }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

export function ContentCardLead(props: PropsWithChildren<unknown>) {
  return (
    <div
      className="typography-h5"
      style={{ color: "var(--color-text-secondary)" }}
    >
      {props.children}
    </div>
  );
}

export function ContentCardGrid(props: PropsWithChildren<{ padded?: boolean }>) {
  return (
    <div className="row-spaced" style={{ paddingTop: props.padded ? 4 : 0 }}>
      {props.children}
    </div>
  );
}

export function ContentCardGridItem({
  children,
  title,
}: PropsWithChildren<{ title: ReactNode }>) {
  return (
    <div
      className="two-col-layout"
      style={{
        gridColumn: "span 1",
      }}
    >
      <div style={{ margin: 4, padding: 4 }}>
        <h5 style={{ color: "var(--color-primary)", margin: 0 }}>
          {title}
        </h5>
        <div style={{ color: "var(--color-text-secondary)" }}>
          {children}
        </div>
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
    <div
      style={{
        gridColumn: `span 1`,
        padding: 8,
        minWidth: 0,
      }}
    >
      <a href={link} target="_blank" rel="noopener noreferrer">
        <h5 style={{ color: "var(--color-text-secondary)", margin: 0 }}>
          {title}
        </h5>
      </a>
      <div style={{ color: "var(--color-text-secondary)", overflowWrap: "anywhere" }}>
        {children}
      </div>
      {img && (
        <a href={link} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", marginTop: 4 }}>
          <RespImage src={img} loading={loading} sizes="(max-width: 900px) 100vw, 50vw" />
        </a>
      )}
    </div>
  );
}
