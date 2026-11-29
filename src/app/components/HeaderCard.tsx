import React, { ReactNode } from "react";
import { PropsWithChildren } from "react";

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
    <div className="card card--header">
      <h1 className="t-h4 card__title--centered">{props.title}</h1>
      <div className="t-h6 rich header-card__text">{props.children}</div>
      <div className="button-row">
        {props.buttons?.map((button) => (
          <StyledButton
            link={button.link}
            key={button.link}
            title={button.title}
          />
        ))}
      </div>
    </div>
  );
}
