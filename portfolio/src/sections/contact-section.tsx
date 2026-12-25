import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { contactInfo, codingProfiles } from "@/data/portfolio-data";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
export function ContactSection() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="block split">
          <div>
            <small className="chapter">09 / Contact</small>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>Have an internship, a research question or a project in mind?</p>
            <a className="email" href={"mailto:" + contactInfo.email}>
              {contactInfo.email} <FiArrowUpRight />
            </a>
            <CopyEmailButton email={contactInfo.email} />
          </div>
          <ContactForm email={contactInfo.email} />
        </div>
        <div className="horizon" aria-hidden="true" />
        <div id="profiles">
          {codingProfiles.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href}>
              <Icon aria-hidden="true" />
              {label}
            </a>
          ))}
          <a href="#home">
            Back to top <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
