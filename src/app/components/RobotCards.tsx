"use client";

import type { PropsWithChildren, ReactNode } from "react";
import Zoom from "react-medium-image-zoom";

import RespImage, { transformedImage } from "./RespImage";
import StyledButton from "./StyledButton";

export function RobotGrid(props: PropsWithChildren<unknown>) {
  return <div className="grid g-robots">{props.children}</div>;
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
  const zoomSrc = transformedImage(full, 2400);

  return (
    <div className="grid g-robot robot">
      <div
        className={
          "robot__media" + (img ? " half" : "")
        }
      >
        <div className="robot__zoom">
          <Zoom
            zoomImg={{ src: zoomSrc, srcSet: zoomSrc, sizes: "100vw" }}
          >
            <RespImage src={img} loading={loading} />
          </Zoom>
        </div>
      </div>
      <div className={"robot__body" + (img ? " half" : "")}>
        <div className="card robot-card">
          <div className="robot-card__content">
            <h1 className="t-h4">
              {year} - {name}
            </h1>
            {record ? <h1 className="t-h5">Record: {record}</h1> : null}
            {children}
          </div>
          <div className="robot-card__actions">
            <div className="robot-card__buttons">
              {cadLink ? (
                <StyledButton link={cadLink} title="CAD Model" small />
              ) : null}
              {techBinder ? (
                <StyledButton link={techBinder} title="Tech Binder" small />
              ) : null}
              {codeLink ? (
                <StyledButton link={codeLink} title="Robot Code" small />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RobotEvents(props: PropsWithChildren<unknown>) {
  return <ul className="robot-events">{props.children}</ul>;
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
    <li className="robot-event">
      <h1 className="t-h6 robot-event__name">
        <a
          href={`https://www.thebluealliance.com/event/${code}`}
          target="_blank"
          rel="noreferrer"
        >
          {name}
        </a>
      </h1>
      <p className="t-body1 robot-event__awards">{awards}</p>
    </li>
  );
}

export function RobotNotes(props: PropsWithChildren<unknown>) {
  return (
    <div className="t-body1 rich robot-notes">
      <b>Notes: </b>
      {props.children}
    </div>
  );
}
