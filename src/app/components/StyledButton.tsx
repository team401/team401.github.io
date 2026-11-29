import React, { ReactNode } from "react";

type btnProps = {
  link: string;
  title: string | ReactNode;
  small?: boolean;
};

export default function StyledButton(props: btnProps) {
  return (
    <a
      href={props.link}
      target="_blank"
      rel="noreferrer"
      className={"btn" + (props.small ? " btn--small" : "")}
    >
      <span
        className={"btn__label" + (props.small ? " btn__label--small" : "")}
      >
        {props.title}
      </span>
    </a>
  );
}
