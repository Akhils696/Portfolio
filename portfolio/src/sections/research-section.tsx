import { FiArrowUpRight } from "react-icons/fi";

export function ResearchSection() {
  return (
    <div className="paper">
      <section id="research" className="wrap block split">
        <div className="research-title">
          <small className="chapter">07 / Studies &amp; publications</small>
          <h2>
            Research<span>.</span>
          </h2>
          <p>Computer vision, experimental measurement and field research</p>
          <svg
            className="scope"
            viewBox="0 0 390 280"
            aria-hidden="true"
            fill="none"
            stroke="#bedbff"
          >
            <defs>
              <clipPath id="lens">
                <circle cx="195" cy="140" r="120" />
              </clipPath>
            </defs>
            <circle
              cx="195"
              cy="140"
              r="131"
              strokeDasharray="1 6"
              strokeWidth="5"
            />
            <circle cx="195" cy="140" r="120" fill="#112f65" />
            <g clipPath="url(#lens)">
              <g className="specimen">
                {Array.from({ length: 42 }, (_, i) => (
                  <circle
                    key={i}
                    cx={70 + ((i * 73) % 250)}
                    cy={12 + ((i * 47) % 260)}
                    r={3 + ((i * 17) % 15)}
                    fill="#5895ef44"
                  />
                ))}
              </g>
              <path
                className="scan"
                stroke="#ff9562"
                strokeWidth="2"
                d="M70 140H320"
              />
            </g>
            <path d="M10 140H92 M298 140H380 M195 0V38 M195 242V280" />
            <path
              stroke="#ffb68b"
              strokeWidth="2"
              d="M164 128v-19h19m24 0h19v19m0 24v19h-19m-24 0h-19v-19"
            />
          </svg>
        </div>
        <div className="studies">
          <section>
            <small>Experimental imaging · Manuscript in preparation</small>
            <h3>How large is a spray droplet?</h3>
            <p>
              I worked on image acquisition and analysis for a centrifugal
              atomizer. Motion blur and overlapping droplets make it easy to
              count two droplets as one. I used segmentation and explainability
              tools to inspect which candidates survived filtering.
            </p>
            <details className="authors">
              <summary>Experimental setup and validation</summary>
              <p>
                Our setup paired a 150 mm slotted disc and Arduino-controlled
                motor with a FASTCAM Mini UX50 high-speed camera. The wider
                acquisition campaign covered over 100,000 images. The figures
                below refer to the smaller analysis run shared on GitHub.
              </p>
              <p>
                I investigated whether frames from the same acquisition could
                leak across training and evaluation sets. I also examined how
                overlapping droplets and changes in lighting affected the masks.
              </p>
              <p>
                Our separate validation notes cover four fixed segmentation
                methods, 25 acquisitions and 420 original images. Controlled
                image variations helped isolate changes in the masks without
                treating each variation as a new observation.
              </p>
            </details>
            <dl className="run-facts">
              {[
                ["1,200", "images analyzed"],
                ["24", "classes"],
                ["41,218", "detections"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p>
              These counts describe one shared run. The size estimates are in
              pixels. Comparing them with physical measurements requires
              independent reference masks and paired instrument readings.
            </p>
            <a className="textlink" href="#droplet-demo">
              Explore the class results <FiArrowUpRight />
            </a>
          </section>
          <section>
            <small>Medical imaging · Implementation study</small>
            <h3>Testing Swin-UMamba on a GPU</h3>
            <p>
              I adapted OpenMedLab’s architecture for a Windows CUDA workflow
              with nnU-Net v2. I tested liver, kidney and spleen masks on
              synthetic inputs. Dice measures how much the regions overlap,
              while surface Dice checks the agreement between their boundaries.
            </p>
            <p>
              Sai Yogeshwer contributed the mathematical analysis and
              performance study. Our repository also includes a separate
              training script for AbdomenMR. My HPC experiments focused on
              submitting training jobs through PBS and resuming work after
              interruptions.
            </p>
            <a
              className="textlink"
              href="https://github.com/Akhils696/Swin-UMamba-Medical-Image-Segmentation/blob/main/docs/COMPUTATIONAL_PERFORMANCE_REPORT.md"
            >
              Read the engineering report <FiArrowUpRight />
            </a>
          </section>
          <section>
            <small>Live-in-Labs · ICSRF 2025 · SSRN working paper</small>
            <h3>
              A Multidimensional Assessment of Drinking Water Scarcity and its
              Socioeconomic Repercussions in Kolundurai Village
            </h3>
            <p>
              Our team used community conversations, participatory rural
              appraisal and human-centered design to study how families obtain
              drinking water. We examined what households spend when they have
              to rely on outside suppliers and how water access affects farming.
            </p>
            <p>
              I co-authored the paper and presented the work at the
              International Conference on Sustainable Resilience.
            </p>
            <details className="authors">
              <summary>Authors and publication record</summary>
              <p>
                Akhil S, Anuja RS, Bhirugu Dev VR, Pabolu Amrutha Sai Spandana,
                Subhalakshmi Balakrishnan, Lalithamani N and Arjun P.
              </p>
              <p>October 2025 · DOI 10.2139/ssrn.5678442</p>
            </details>
            <a
              className="textlink"
              href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5678442"
            >
              Read on SSRN <FiArrowUpRight />
            </a>
          </section>
        </div>
      </section>
    </div>
  );
}
