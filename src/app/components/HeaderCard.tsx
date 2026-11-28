import { PropsWithChildren, ReactNode } from "react";

import StyledButton from "./StyledButton";

export type HeaderButton = {
  link: string;
  title: ReactNode | string;
};

type HeaderCardProps = {
  title: ReactNode | string;
  buttons?: HeaderButton[];
};

export default function HeaderCard(props: PropsWithChildren<HeaderCardProps>) {
  return (
    <>
      <div className="card" style={{ marginBottom: 24, padding: 24 }}>
        <h1
          className="card-title-centered"
          style={{ paddingBottom: 8, textAlign: "center" }}
        >
          {props.title}
        </h1>
        <div
          style={{
            color: "var(--color-text-secondary)",
            fontSize: "1rem",
            lineHeight: 1.5,
          }}
        >
          {props.children}
        </div>
        <div className="link-btn-row">
          {props.buttons?.map((button) => (
            <StyledButton
              link={button.link}
              key={button.link}
              title={button.title}
            />
          ))}
        </div>
      </div>
    </>
  );
}
