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
    <div style={{ width: "100%" }}>
      <div className="tier-heading" style={{ paddingTop: 24, paddingBottom: 4 }}>
        {name}
      </div>
      <hr className="tier-divider" />
      <div className="sponsor-grid">
        {sponsors}
      </div>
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
  const xsCols = Math.ceil(sponsorTierSize / 2);
  const smCols = Math.max(1, sponsorTierSize - 1);
  const mdCols = sponsorTierSize;

  return (
    <div
      className="sponsor-item"
      style={{
        gridColumn: `span ${xsCols}`,
      }}
    >
      <a href={link} target="_blank" rel="noopener noreferrer" aria-label={name}>
        <RespImage
          src={img}
          loading={loading}
          sizes={(10 - sponsorTierSize) * 25 + "vw"}
        />
      </a>
    </div>
  );
}
