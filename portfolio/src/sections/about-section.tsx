import { Terrain } from "@/components/terrain";
import { FiArrowUpRight } from "react-icons/fi";
const skills = [
  ["Languages", "Python, Java, C, Embedded C, JavaScript, TypeScript, Shell"],
  [
    "AI & machine learning",
    "Computer vision, NLP, CNNs, retrieval-augmented generation, LLM APIs, SHAP, OpenCV",
  ],
  ["Web & APIs", "React, Next.js, Node.js, Express, FastAPI, REST"],
  [
    "Data & tools",
    "PostgreSQL, MongoDB, Weaviate, Milvus, Firebase, Docker, Git, Postman",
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
            <Terrain />
          </div>
          <div>
            <p className="lead">
              I’m a computer science undergraduate at Amrita Vishwa Vidyapeetham
              in Coimbatore, India.
            </p>
            <p>
              I like to work on both sides of a model. In the lab, that means
              checking which droplets an algorithm missed. In an app, it means
              deciding what a dispatcher needs to see first.
            </p>
            <p>
              I’m looking for internships where I can take an idea from an
              experiment to software people use.
            </p>
            <h3>Technical expertise</h3>
            <dl>
              {skills.map(([category, items]) => (
                <div key={category}>
                  <dt>{category}</dt>
                  <dd>{items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
      <section className="wrap block split" id="experience">
        <h2>
          Experience<span>.</span>
        </h2>
        <div>
          <small>May 2025 · Remote</small>
          <h3>Python Development Intern</h3>
          <a className="textlink" href="https://github.com/Akhils696/ShadowFox">
            ShadowFox <FiArrowUpRight />
          </a>
          <p>
            I broke Python assignments into reusable modules, debugged the
            individual steps and documented how the pieces fit together.
          </p>
        </div>
      </section>
      <div className="paper">
        <section id="research" className="wrap block split">
          <h2>
            Research<span>.</span>
          </h2>
          <div>
            <small>ICSRF · 2025</small>
            <h3>Multidimensional Assessment of Drinking Water Scarcity</h3>
            <p>
              I studied the social and economic impact of water scarcity using
              human-centered design and participatory rural appraisal. I
              authored and presented the work at the International Conference on
              Sustainable Resilience.
            </p>
            <a
              className="textlink"
              href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5678442"
            >
              Read on SSRN <FiArrowUpRight />
            </a>
          </div>
        </section>
      </div>
      <section className="wrap block split" id="achievements">
        <h2>
          Achievements<span>.</span>
        </h2>
        <div>
          <small>Education &amp; competitions</small>
          <h3>8.3 / 10 CGPA</h3>
          <p>B.Tech in Computer Science and Engineering, expected 2028.</p>
          <h3>4 hackathons</h3>
          <p>
            I built prototypes with teammates at four open hackathons and
            participated in competitive programming contests.
          </p>
        </div>
      </section>
    </>
  );
}
