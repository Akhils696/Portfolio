import { ProfileConsole } from "@/components/profile-console";
import { SkyRelay } from "@/components/sky-relay";
import Image from "next/image";
import { Cableway } from "@/components/cableway";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiMail,
} from "react-icons/fi";
import { Navigation } from "@/components/navigation";
import {
  codingProfiles,
  contactInfo,
  heroContent,
} from "@/data/portfolio-data";

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="landscape">
        <Image
          src="/summit.webp"
          alt=""
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div aria-hidden="true" className="flock">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <svg key={i} viewBox="0 0 30 14">
            <path d="M0 2Q9 1 15 9Q20 2 30 0Q20 5 15 14Q9 5 0 2" />
          </svg>
        ))}
      </div>
      <Cableway />
      <header className="wrap">
        <a className="mark" href="#home" aria-label="Akhil Senthil home">
          <svg viewBox="0 0 72 46" aria-hidden="true">
            <path
              fill="currentColor"
              d="M0 41 24 5h10l6 36H29l-4-22-13 22zm43-36h27l-6 9H45l-1 5h13q10 0 7 9l-2 6q-2 7-10 7H43l-2-9h12l1-5H41q-9 0-6-9l2-6q2-7 6-7Z"
            />
            <circle fill="var(--orange)" cx="20" cy="37" r="5" />
          </svg>
        </a>
        <Navigation />
        <a className="pill talk" href="#contact">
          Let’s talk <FiArrowUpRight />
        </a>
      </header>
      <div className="wrap lab">
        <div className="intro">
          <div className="available">
            <i />
            CSE student · Open to internships
          </div>
          <h1>
            <b>Akhil</b>{" "}
            <b>
              Senthil<span>.</span>
            </b>
          </h1>
          <p className="role">
            AI/ML Researcher <span>&amp;</span> Full-Stack Developer
          </p>
          <p className="summary">
            I study Computer Science and Engineering at Amrita, Coimbatore. I
            build tools to measure spray droplets, forecast demand and flag
            sensitive text.
          </p>
          <div className="actions">
            <a href="#projects" className="pill">
              View projects <FiArrowDown />
            </a>
            <SkyRelay />
          </div>
          <div className="socials">
            <a className="resume-link" href={heroContent.resumeHref} download>
              Résumé <FiDownload />
            </a>
            {codingProfiles.slice(0, 2).map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            ))}
            <a href={"mailto:" + contactInfo.email} aria-label="Email Akhil">
              <FiMail />
            </a>
          </div>
        </div>
        <ProfileConsole />
      </div>
    </section>
  );
}
