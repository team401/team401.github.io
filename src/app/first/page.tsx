import * as React from "react";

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
      <div className="grid g-first">
        {firstSections.map((section) => (
          <div className="grid g-section" key={section.link}>
            <div className="half section__media">
              <RespImage src={section.img} loading={section.loading} />
            </div>
            <div className="half section__body">
              <div className="card section-card">
                <div className="section-card__content">
                  <h1 className="t-h5 first-card__title">
                    {section.heading}
                  </h1>
                  <div className="first-meta">
                    <h1 className="t-h6 first-meta__item">
                      Ages: {section.ages}
                    </h1>
                    <h1 className="t-h6 first-meta__item">
                      Grades: {section.grades}
                    </h1>
                  </div>
                  <p className="t-body1--large first-card__text">
                    {section.para}
                  </p>
                </div>
                <div className="button-wrap button-wrap--flush">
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
