import React from "react";
import { PropsWithChildren } from "react";

export default function Page(props: PropsWithChildren<unknown>) {
  return <div className="container page">{props.children}</div>;
}
