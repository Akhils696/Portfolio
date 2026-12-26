import { GitHubActivity } from "@/components/github-activity";
import { ResearchSection } from "./research-section";
import { Terrain } from "@/components/terrain";
import {
  FiArrowUpRight,
  FiCode,
  FiActivity,
  FiEye,
  FiMessageSquare,
  FiGlobe,
  FiDatabase,
  FiCpu,
  FiServer,
  FiCheckCircle,
  FiAward,
  FiTerminal,
  FiUsers,
} from "react-icons/fi";
import { skills } from "@/data/engineering";
import { codingProfiles } from "@/data/portfolio-data";

const skillIcons = [
  FiCode,
  FiActivity,
  FiEye,
  FiMessageSquare,
  FiGlobe,
  FiDatabase,
  FiCpu,
  FiServer,
  FiCheckCircle,
];
const experience = [
  [
    "Community · December 2026",
    "ACM COMPUTE 2026",
    "I helped the organizing team coordinate guest arrivals, transport schedules and sponsor materials. I also handled communications with faculty and conference partners.",
    "Conference at Amrita",
    "https://www.amrita.edu/events/acm-compute-2026-ninth-annual-conference-on-computing-education/",
  ],
  [
    "Infosys Springboard · Team 1 · 2026",
    "Solution Architect & ML Developer",
    "As lead engineer on PricePilot AI, I worked on how the pricing models connect to the API and dashboard. The team built a simulator for comparing the effects of price, demand and cost changes.",
    "PricePilot AI · Team project",
    "https://github.com/Akhils696/Price-Pilot-AI",
  ],
  [
    "Studio project · May 2026",
    "Aurentra Technologies",
    "I explored how a small technology studio could present automation, web and mobile services to prospective clients. I built the Next.js site around service examples, animated product views and an inquiry form.",
    "Website source",
    "https://github.com/Akhils696/Aurentra",
  ],
  [
    "Virtual internship · May 2025",
    "Python Development Intern",
    "I practiced Python fundamentals through exercises on collections, loops and classes, then applied those skills to a Hangman game and a web scraper.",
    "ShadowFox",
    "https://github.com/Akhils696/ShadowFox",
  ],
];

export function AboutSection() {
  return (
    <>
      <div className="tint">
        <section id="about" className="wrap block split">
          <div className="profile-art">
            <small className="chapter">04 / Profile</small>
            <h2>
              About me<span>.</span>
            </h2>
            <div className="jump">
              <a href="#engineering">Technical skills</a>
              <a href="#github">GitHub activity</a>
              <a href="#experiments">Experiments</a>
              <a href="#achievements">Achievements</a>
            </div>
            <Terrain />
          </div>
          <div>
            <p className="lead">
              I’m pursuing a B.Tech in Computer Science and Engineering at
              Amrita Vishwa Vidyapeetham in Coimbatore, India.
            </p>
            <p>
              How can someone tell when the software is wrong? In the lab, that
              question leads me to check which droplets a model missed. In
              TrustLens, it led me to give reviewers a way to challenge a
              redaction.
            </p>
            <p>
              I’m looking for AI/ML and software engineering internships where I
              can build full-stack applications, work with researchers and test
              models against real observations.
            </p>
          </div>
        </section>
        <section id="engineering" className="wrap block">
          <small className="chapter">05 / Toolkit</small>
          <h2>
            Technical expertise<span>.</span>
          </h2>
          <dl>
            {skills.map(([category, items, label, url], i) => {
              const Icon = skillIcons[i] ?? FiCode;
              return (
                <div key={category}>
                  <dt>
                    <Icon aria-hidden="true" />
                    {category}
                  </dt>
                  <dd>
                    {items}
                    <a className="textlink" href={url}>
                      {label}
                      <FiArrowUpRight />
                    </a>
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
        <GitHubActivity />
      </div>
      <section className="wrap block split" id="experience">
        <div className="career-title">
          <small className="chapter">06 / Career</small>
          <h2>
            Experience<span>.</span>
          </h2>
          <svg className="trail" viewBox="0 0 420 300" aria-hidden="true">
            <path
              fill="#dee7f2"
              d="M0 280 90 130 158 190 246 69 330 155 373 115 420 224V280Z"
            />
            <path
              fill="#b1c9e6"
              d="M0 280 90 130 77 239 156 197 246 69 204 198 303 143 420 248V280Z"
            />
            <path
              fill="#315e9d"
              d="M0 280 91 224 171 251 346 69 420 143V280Z"
            />
            <path
              fill="#15386d"
              d="M101 280 229 224 346 69 317 217 420 143V280Z"
            />
            <path
              fill="#fcf9f1"
              d="M346 69 306 111 329 104 335 122 348 98 377 100Z"
            />
            <g stroke="var(--orange)" strokeWidth="4" fill="none">
              <path
                className="route"
                pathLength="1"
                d="M45 260 Q179 243 198 209 T245 152 Q325 139 312 119 T346 69"
              />
              <path d="M346 69V15l42 12-42 13" fill="var(--orange)" />
              {[
                [45, 260],
                [198, 209],
                [245, 152],
                [346, 69],
              ].map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="7" fill="white" />
              ))}
            </g>
          </svg>
        </div>
        <div className="timeline">
          {experience.map(([date, title, description, label, url]) => (
            <div key={title}>
              <small>{date}</small>
              <h3>{title}</h3>
              <p>{description}</p>
              <a className="textlink" href={url}>
                {label}
                <FiArrowUpRight />
              </a>
            </div>
          ))}
        </div>
      </section>
      <ResearchSection />
      <section className="wrap block" id="achievements">
        <small className="chapter">08 / Education &amp; competitions</small>
        <h2>
          Achievements<span>.</span>
        </h2>
        <div className="milestones">
          <div>
            <FiAward aria-hidden="true" />
            <h3>
              <b>8.3</b> / 10 CGPA
            </h3>
            <p>
              B.Tech in CSE · Amrita, Coimbatore
              <br />
              Started in 2024 · Expected graduation in 2028
            </p>
          </div>
          <div>
            <FiUsers aria-hidden="true" />
            <h3>
              <b>4</b> hackathons
            </h3>
            <p>
              I built prototypes with teammates at four open hackathons. My
              project archive includes HACTIVATORS, a drone camera and GPS
              simulation for SIH 2024, and Smart Offer, a reservation system for
              the Willovate Hackathon.
            </p>
            <a
              className="textlink"
              href="https://github.com/Akhils696/HACTIVATORS/blob/main/SIH2024_HACTIVATORS.pptx"
            >
              SIH presentation <FiArrowUpRight />
            </a>
            <a
              className="textlink"
              href="https://github.com/Akhils696/Smart-offer-slot-booking-system"
            >
              Smart Offer <FiArrowUpRight />
            </a>
          </div>
          <div>
            <FiTerminal aria-hidden="true" />
            <h3>Competitive programming</h3>
            <p>
              I take part in programming contests and practice algorithms in
              Python. My solutions include tree comparisons and binary prefix
              problems.
            </p>
            {codingProfiles
              .filter((p) => ["HackerRank", "LeetCode"].includes(p.label))
              .map((p) => (
                <a className="textlink" key={p.label} href={p.href}>
                  {p.label} <FiArrowUpRight />
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
