export type Project = {
  name: string;
  category: string;
  group: "AI / ML" | "Systems";
  summary: string;
  problem: string;
  approach: string;
  result: string;
  stack: string[];
  repo?: string;
  images?: [string, string][];
  featured?: boolean;
  demo?: string;
  credit?: string;
};
export const projects: Project[] = [
  {
    name: "Swin-UMamba",
    category: "Medical imaging · Sep 2026",
    group: "AI / ML",
    repo: "Swin-UMamba-Medical-Image-Segmentation",
    summary:
      "Adapting a medical segmentation pipeline to run on Windows GPUs, from synthetic organ masks to NIfTI files.",
    problem:
      "I wanted to test the entire segmentation workflow on a Windows GPU, including the selective scan operation that moves across an image in four directions.",
    approach:
      "I integrated the Swin-UMamba network with nnU-Net and worked on the PyTorch selective scan path for CUDA. I built a synthetic test pipeline for liver, kidney and spleen masks. Sai Yogeshwer contributed the mathematical and performance analysis.",
    result:
      "The pipeline measures region overlap with Dice and boundary agreement with normalized surface Dice, then exports masks and metrics. Synthetic cases test the workflow and do not establish clinical accuracy.",
    stack: ["PyTorch", "CUDA", "nnU-Net", "NIfTI"],
    images: [
      [
        "swin",
        "Swin-UMamba architecture diagram from the project repository. Original architecture by OpenMedLab.",
      ],
    ],
    credit: "https://github.com/openmedlab/Swin-UMamba",
  },
  {
    name: "PricePilot AI",
    category: "Pricing intelligence · Aug 2026",
    group: "AI / ML",
    repo: "Price-Pilot-AI",
    featured: true,
    summary:
      "A pricing dashboard that lets retailers compare demand forecasts, competitor prices and margin constraints.",
    problem:
      "A lower price can increase orders while cutting profit. Retailers need to see both effects before changing a catalog.",
    approach:
      "As solution architect, lead engineer and ML developer on Infosys Springboard Team 1, I worked on the model pipeline and Flask services. The team used more than 100,000 e-commerce orders to train the pricing models.",
    result:
      "The dashboard compares ten regressors, shows a 30-day demand forecast and lets users test changes to price, costs and competitor behavior. Reports can be exported as PDF, Excel or CSV.",
    stack: ["Python", "Flask", "XGBoost", "LightGBM", "SHAP"],
    images: [
      [
        "pricing",
        "Revenue, order volume and customer distribution on the overview dashboard.",
      ],
      [
        "engine",
        "Price engine with product inputs and a recommended selling price.",
      ],
      ["demand", "Demand forecast with upper and lower bounds."],
      ["models", "Leaderboard comparing ten regression models."],
    ],
  },
  {
    name: "TrustLens",
    category: "Document privacy · Jun 2026",
    group: "AI / ML",
    repo: "TrustLens-Sprint-Four-Hack",
    featured: true,
    summary:
      "A document review tool that explains why text was flagged for redaction and lets readers challenge what was missed.",
    problem:
      "A redacted document can still leak sensitive information. A reviewer needs to inspect the words the system left visible as well as the ones it removed.",
    approach:
      "The Next.js workspace connects to a FastAPI service that parses documents and uses Gemini for contextual analysis. Reviewers can select unmarked passages, request an explanation and flag missed details.",
    result:
      "The review step lets users approve or reject proposed changes before the PDF redaction engine produces a copy. The workflow keeps the final decision with the reviewer.",
    stack: ["Next.js", "FastAPI", "Gemini", "PyMuPDF"],
    images: [
      [
        "trust",
        "TrustLens landing page showing the explanation for a flagged name.",
      ],
      [
        "workflow",
        "Review flow from upload and detection to approval and export.",
      ],
    ],
  },
  {
    name: "Smart Offer",
    category: "Booking systems · May 2026",
    group: "Systems",
    repo: "Smart-offer-slot-booking-system",
    summary:
      "A reservation system designed for the moment two customers try to claim the last slot.",
    problem:
      "Restaurants, salons and other businesses need the availability shown to customers to match their actual capacity.",
    approach:
      "This Willovate hackathon submission pairs a React marketplace with a .NET API. The booking transaction uses an optimistic concurrency check to detect changes to a slot since the request began.",
    result:
      "A conflicting update rolls back and returns HTTP 409 so the interface can ask the customer to choose again. The admin dashboard separates business, offer and booking management.",
    stack: ["TypeScript", "React", ".NET 8", "EF Core", "PostgreSQL"],
    images: [
      [
        "booking",
        "Smart Offer marketplace, captured locally without a connected inventory service.",
      ],
    ],
  },
  {
    name: "Aurentra",
    category: "Interaction design · May 2026",
    group: "Systems",
    repo: "Aurentra",
    summary:
      "A technology studio website with scroll-linked device mockups and a guided inquiry flow.",
    problem:
      "A visitor evaluating automation services needs to understand what the studio builds before deciding whether to get in touch.",
    approach:
      "I composed the home page from reusable Next.js sections and layered device mockups. Framer Motion and Lenis coordinate page transitions, scroll depth and product reveals.",
    result:
      "Visitors can move from the service overview to individual company, career and insight pages, then use the contact form to submit an inquiry.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Lenis"],
    images: [
      [
        "aurentra",
        "Aurentra Technologies homepage, captured from the local production build.",
      ],
    ],
  },
  {
    name: "Student Planner",
    category: "Academic software · Mar 2026",
    group: "Systems",
    repo: "Student-Manager",
    summary:
      "A workspace for managing student records, assignments and approaching deadlines.",
    problem:
      "A list of students and a separate calendar make it difficult to see whose work is overdue.",
    approach:
      "The React frontend uses Redux to manage student and task views. The Express API stores records in MongoDB and handles authentication.",
    result:
      "Users can search and filter student records, assign priorities and view work by deadline. The notification system flags upcoming and overdue tasks.",
    stack: ["React", "Redux", "Express", "MongoDB"],
  },
  {
    name: "Airfoil self-noise",
    demo: "#airfoil-demo",
    category: "Explainable ML · Feb 2026",
    group: "AI / ML",
    repo: "Airfoil-Self-Noise-prediction",
    summary:
      "Comparing six regression models and tracing a sound-pressure prediction back to five airfoil inputs.",
    problem:
      "Prediction error alone does not show which inputs influence a noise estimate or whether a more complex model is worth using.",
    approach:
      "I compared a linear baseline with regularized models and a neural network. The hybrid approach trains a multilayer perceptron on the residuals of the linear model. SHAP visualizes individual feature contributions.",
    result:
      "The project report lists 1,323 samples, including 265 test cases. The hybrid model had the lowest reported RMSE at 1.5826, compared with 3.0150 for the neural network alone.",
    stack: ["Python", "Regression", "MLP", "SHAP"],
    images: [
      ["airfoil", "Model comparison plot from the airfoil analysis."],
      [
        "shap",
        "SHAP values for frequency, chord length, attack angle, velocity and displacement thickness.",
      ],
    ],
  },
  {
    name: "Droplet analysis",
    demo: "#droplet-demo",
    category: "Computer vision",

    group: "AI / ML",
    summary:
      "Measuring spray droplets across more than 100,000 experimental images.",
    problem:
      "A centrifugal atomizer produces droplets of different sizes. In a busy frame, reflections and overlapping edges can look like droplets too.",
    approach:
      "I used OpenCV to find candidates, SAM3 to separate their outlines and a CNN to filter the results. SHAP helped me inspect which features influenced the model.",
    result:
      "The final published run identified 41,218 droplets across 1,200 images and 24 classes. The repository includes consolidated result tables and the analysis code.",
    stack: ["Python", "OpenCV", "SAM3", "CNN", "SHAP"],
    repo: "sam3-cnn-shap-droplet-pipeline",
  },
  {
    name: "RAPID-100",
    category: "Speech & NLP",
    images: [
      [
        "rapid",
        "Dispatcher dashboard in standby mode, captured from the local frontend.",
      ],
    ],
    group: "AI / ML",
    summary:
      "Turning emergency calls into structured information for dispatchers.",
    problem:
      "During an emergency call, dispatchers need to track the location, the type of incident and its urgency as the caller speaks.",
    approach:
      "I connected Whisper transcription to a classification pipeline and extracted location names from the transcript. FastAPI and WebSockets stream updates to a React dashboard.",
    result:
      "The prototype distinguishes five incident types and four priority levels. A simulation mode lets reviewers follow a call from audio to a routing suggestion.",
    stack: ["Whisper", "FastAPI", "React", "WebSockets", "SHAP"],
    repo: "rapid100-ai-dispatch",
  },
  {
    name: "Evo Academy",
    category: "Applied AI",
    group: "AI / ML",
    summary:
      "A study tool that turns PDFs and class notes into guided practice.",
    problem:
      "A generic chatbot can drift away from the material a student needs to review.",
    approach:
      "I split documents into passages, embedded them and retrieved relevant passages before generating an answer. The quiz flow uses previous responses to tailor practice.",
    result:
      "Learners can ask questions grounded in their own material and get follow-up quizzes and recommendations in the same workspace.",
    stack: ["Next.js", "FastAPI", "LangChain", "Weaviate", "Docker"],
  },
  {
    name: "kpr-api",
    category: "Developer tools",
    group: "Systems",
    summary:
      "An interactive workspace for exploring and testing API endpoints.",
    problem:
      "Developers often switch between documentation, a request client and performance charts when investigating an endpoint.",
    approach:
      "I built a modular TypeScript dashboard with an Express backend, interactive documentation and an in-browser request editor.",
    result:
      "Developers can inspect endpoints, send test requests and review performance charts without leaving the dashboard.",
    stack: ["React", "TypeScript", "Express", "Node.js", "Chart.js"],
  },
  {
    name: "CyberAgent",
    category: "Systems",
    group: "Systems",
    summary:
      "Coordinating specialized agents for controlled security simulations.",
    problem:
      "A defensive exercise can involve multiple tools that each handle one part of the workflow.",
    approach:
      "I assigned separate tasks to specialized agents and connected them through a Python service with REST interfaces.",
    result:
      "The prototype brings agent coordination and defensive simulation tasks into a single Docker-based environment.",
    stack: ["Python", "FastAPI", "Docker", "Redis"],
  },
];
