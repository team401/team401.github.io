"use client";

import { PropsWithChildren, ReactNode } from "react";
import Zoom from "react-medium-image-zoom";

import RespImage, { transformedImage } from "./RespImage";
import StyledButton from "./StyledButton";

export function RobotGrid(props: PropsWithChildren<unknown>) {
  return (
    <div className="row-spaced">
      {props.children}
    </div>
  );
}

export function Robot({
  cadLink,
  children,
  codeLink,
  full,
  img,
  loading,
  name,
  record,
  techBinder,
  year,
}: PropsWithChildren<{
  cadLink?: string;
  codeLink?: string;
  full: string;
  img: string;
  loading?: "eager" | "lazy";
  name: ReactNode;
  record?: string;
  techBinder?: string;
  year: number;
}>) {
  return (
    <div style={{ paddingTop: 20, width: "100%" }}>
      <div className="two-col-layout">
        <div className="two-col-img">
          <div className="img-container">
            <Zoom zoomImg={{ src: transformedImage(full, 2400) }}>
              <RespImage src={img} loading={loading} />
            </Zoom>
          </div>
        </div>
        <div className="two-col-content" style={{ marginBottom: 20 }}>
          <div className="card robot-card">
            <div className="card-content">
              <h3 style={{ color: "var(--color-text-secondary)" }}>
                {year} - {name}
              </h3>
              {record && (
                <p style={{ color: "var(--color-text-secondary)", margin: 0 }}>
                  Record: {record}
                </p>
              )}
              {children}
            </div>
            <div className="card-actions">
              <div className="card-actions-inner">
                {cadLink && (
                  <StyledButton link={cadLink} title="CAD Model" small />
                )}
                {techBinder && (
                  <StyledButton link={techBinder} title="Tech Binder" small />
                )}
                {codeLink && (
                  <StyledButton link={codeLink} title="Robot Code" small />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RobotEvents(props: PropsWithChildren<unknown>) {
  return (
    <ul className="disc" style={{ paddingLeft: 24 }}>
      {props.children}
    </ul>
  );
}

export function RobotEvent({
  awards,
  code,
  name,
}: {
  awards?: string;
  code: string;
  name: ReactNode;
}) {
  return (
    <li style={{ display: "list-item", marginLeft: 12, padding: 0, marginBottom: 0 }}>
      <h6 style={{ color: "var(--color-text-secondary)", margin: 0 }}>
        <a
          href={`https://www.thebluealliance.com/event/${code}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {name}
        </a>
      </h6>
      <p style={{ color: "var(--color-text-secondary)", margin: 0 }}>
        {awards}
      </p>
    </li>
  );
}

export function RobotNotes(props: PropsWithChildren<unknown>) {
  return (
    <div style={{ color: "var(--color-text-secondary)", paddingTop: 4 }}>
      <b>Notes: </b>
      {props.children}
    </div>
  );
}
