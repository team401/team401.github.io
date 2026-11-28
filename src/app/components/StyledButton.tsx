import { ReactNode } from "react";

type btnProps = {
  link: string;
  title: string | ReactNode;
  key?: string;
  small?: boolean;
};

export default function StyledButton(props: btnProps) {
  const className = [
    "link-btn",
    props.small ? "link-btn-small" : "link-btn-large",
  ].join(" ");

  return (
    <a
      href={props.link}
      key={props.key}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {props.title}
    </a>
  );
}
