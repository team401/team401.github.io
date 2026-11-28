import * as React from "react";

import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  TwitterIcon,
  YouTubeIcon,
} from "./icons";

const socials = [
  {
    icon: <GitHubIcon />,
    label: "GitHub",
    link: "http://github.com/team401",
  },
  {
    icon: <InstagramIcon />,
    label: "Instagram",
    link: "https://instagram.com/team401",
  },
  {
    icon: <FacebookIcon />,
    label: "Facebook",
    link: "https://www.facebook.com/copperheadrobotics/",
  },
  {
    icon: <TwitterIcon />,
    label: "Twitter",
    link: "https://twitter.com/frcteam401",
  },
  {
    icon: <YouTubeIcon />,
    label: "YouTube",
    link: "https://www.youtube.com/@FRCTeam401CopperheadRobotics",
  },
];

function Copyright() {
  return (
    <p className="t-subtitle1 copyright">
      {"Copyright © "}
      <a className="copyright__link" href="https://team401.github.io/">
        FRC Team 401
      </a>{" "}
      {new Date().getFullYear()}.
    </p>
  );
}

export default function Footer() {
  return (
    <div className="site-footer">
      <footer className="site-footer__inner">
        <div className="socials">
          {socials.map((social) => (
            <a
              href={social.link}
              key={social.link}
              className="social-link"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <Copyright />
      </footer>
    </div>
  );
}

export const FooterMemo = React.memo(Footer);
