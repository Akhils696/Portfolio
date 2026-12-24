import { ResearchSection } from "./research-section";
import { Terrain } from "@/components/terrain";
import { FiArrowUpRight } from "react-icons/fi";
import { skills } from "@/data/engineering";
import { codingProfiles } from "@/data/portfolio-data";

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
            <h2>
              About me<span>.</span>
            </h2>
            <div className="jump">
              <a href="#engineering">Technical skills</a>
              <a href="#experiments">Experiments</a>
              <a href="#achievements">Achievements</a>
            </div>
            <Terrain />
          </div>
          <div>
            <p className="lead">
              I’m a computer science undergraduate at Amrita Vishwa Vidyapeetham
              in Coimbatore, India.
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
            <div id="engineering">
              <h3>Technical expertise</h3>
              <dl>
                {skills.map(([category, items, label, url]) => (
                  <div key={category}>
                    <dt>{category}</dt>
                    <dd>
                      {items}
                      <a className="textlink" href={url}>
                        {label}
                        <FiArrowUpRight />
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>
      <section className="wrap block split" id="experience">
        <h2>
          Experience<span>.</span>
        </h2>
        <div>
          {experience.map(([date, title, description, label, url], i) => (
            <div key={title}>
              {i > 0 && <hr />}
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
      <section className="wrap block split" id="achievements">
        <h2>
          Achievements<span>.</span>
        </h2>
        <div>
          <small>Education &amp; competitions</small>
          <h3>8.3 / 10 CGPA</h3>
          <p>
            B.Tech in Computer Science and Engineering at Amrita Vishwa
            Vidyapeetham, Coimbatore · 2024–2028 (expected).
          </p>
          <h3>4 hackathons</h3>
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
      </section>
    </>
  );
}
