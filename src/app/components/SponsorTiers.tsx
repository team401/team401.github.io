import { Children, cloneElement, isValidElement } from "react";
import type { PropsWithChildren, ReactElement, ReactNode } from "react";

import RespImage from "./RespImage";

export function SponsorTier({
  children,
  name,
  size,
}: PropsWithChildren<{ name: ReactNode; size: number }>) {
  const sponsors = Children.map(children, (child) => {
    if (!isValidElement(child)) {
      return child;
    }

    return cloneElement(
      child as ReactElement<{ sponsorTierSize?: number }>,
      { sponsorTierSize: size }
    );
  });

  return (
    <div className="sponsor-tier">
      <div className="tier-heading">
        <h1 className="t-h4">{name}</h1>
      </div>
      <hr className="tier-divider" />
      <div className="sponsor-grid">{sponsors}</div>
    </div>
  );
}

export function Sponsor({
  img,
  link,
  loading,
  name,
  sponsorTierSize = 1,
}: {
  img: string;
  link: string;
  loading?: "eager" | "lazy";
  name: string;
  sponsorTierSize?: number;
}) {
  const tierClass =
    sponsorTierSize === 3
      ? " sponsor-item--silver"
      : sponsorTierSize >= 4
        ? " sponsor-item--copper"
        : " sponsor-item--gold";

  return (
    <div className={"sponsor-item" + tierClass}>
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="sponsor-logo-link"
        aria-label={name}
      >
        <RespImage
          src={img}
          loading={loading}
          sizes={(10 - sponsorTierSize) * 25 + "vw"}
        />
      </a>
    </div>
  );
}
