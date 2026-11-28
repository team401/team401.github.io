import { PropsWithChildren } from "react";

export default function Page(props: PropsWithChildren<unknown>) {
  return (
    <div className="container" style={{ paddingTop: 48 }}>
      {props.children}
    </div>
  );
}
