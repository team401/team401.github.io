import * as React from "react";
import { PropsWithChildren } from "react";
import type { ReactNode } from "react";

import { firstSections } from "./FirstData";
import HeaderCard from "../components/HeaderCard";
import { HeaderButton } from "../components/HeaderCard";
import StyledButton from "../components/StyledButton";
import Page from "../components/Page";
import RespImage from "../components/RespImage";

export default function AboutFirst() {
  const headerTitle = (
    <>
      What is <i>FIRST</i> ?
    </>
  );

  const headerButtons: HeaderButton[] = [
    {
      title: (
        <>
          <i>FIRST</i> Website
        </>
      ),
      link: "https://firstinspires.org",
    },
    {
      title: "Find a Team",
      link: "https://www.firstinspires.org/team-event-search#type=teams&sort=name&programs=FLLJR,FLL,FTC,FRC&year=2023",
    },
  ];

  return (
    <Page>
      <HeaderCard title={headerTitle} buttons={headerButtons}>
        <>
          <i>FIRST</i>® (For Inspiration and Recognition of Science and
          Technology) was founded by Dean Kamen in 1982. The <i>FIRST</i> vision
          is &quot;to transform our culture by creating a world where science
          and technology are celebrated and where young people dream of becoming
          science and technology leaders.&quot; Today, thousands of <i>FIRST</i>{" "}
          competitions are held all over the world for children of all age
          groups and backgrounds.
        </>
      </HeaderCard>
      <div className="row-spaced">
        {firstSections.map((section) => (
          <div className="two-col-layout" key={section.link}>
            <div className="two-col-img">
              <RespImage src={section.img} loading={section.loading} />
            </div>
            <div className="two-col-content" style={{ marginBottom: 24 }}>
              <div className="card" style={{ minHeight: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ minHeight: "100%" }}>
                  <h3
                    className="typography-h5"
                    style={{
                      color: "var(--color-text-secondary)",
                      textAlign: "center",
                      paddingBottom: 0,
                    }}
                  >
                    {section.heading}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      gap: "2rem",
                      justifyContent: "center",
                      alignItems: "center",
                      paddingBottom: 4,
                    }}
                  >
                    <span style={{ color: "var(--color-text-secondary)" }}>
                      Ages: {section.ages}
                    </span>
                    <span style={{ color: "var(--color-text-secondary)" }}>
                      Grades: {section.grades}
                    </span>
                  </div>
                  <p
                    style={{
                      color: "var(--color-text-secondary)",
                      fontSize: "large",
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    {section.para}
                  </p>
                </div>
                <div style={{ justifyContent: "center", textAlign: "center", padding: 0 }}>
                  <StyledButton link={section.link} title="Find out more" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

export const FirstMemo = React.memo(AboutFirst);
