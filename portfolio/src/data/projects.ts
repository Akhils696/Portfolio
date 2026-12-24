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
  flow?: string[];
  note?: string;
  sources?: [string, string][];
};
export const projects: Project[] = [
  {
    name: "Centrifugal atomizer",
    demo: "#droplet-demo",
    category: "Experimental imaging · 2026",
    group: "AI / ML",
    summary:
      "Tracing a droplet from a high-speed frame to a size estimate, including the cases where the measurement can fail.",
    problem:
      "A centrifugal atomizer produces droplets of different sizes. In a busy frame, reflections and overlapping edges can look like droplets too.",
    approach:
      "I used OpenCV to find candidate droplets, then prompted SAM3 to separate their outlines. Geometry checks, a CNN and SHAP-based filtering helped screen out reflections and overlapping shapes.",
    result:
      "The shared run retained 41,218 detections from 1,200 images across 24 classes. Its mean Sauter diameter was 15.76 pixels. The interactive chart uses the class-level table from this run.",
    stack: ["OpenCV", "SAM3", "PyTorch", "CNN", "SHAP", "Grad-CAM"],
    repo: "sam3-cnn-shap-droplet-pipeline",
    flow: [
      "High-speed frames",
      "OpenCV candidates",
      "SAM3 masks",
      "CNN & SHAP",
      "D₃₂ in pixels",
    ],
    note: "Consecutive frames can show nearly identical spray patterns. Grouping frames by acquisition helps test whether a model generalizes to another run. Independent reference masks and paired instrument readings are still needed to validate physical measurements.",
    sources: [
      [
        "Analysis pipeline",
        "March1finalrun/professional_sam3_droplet_pipeline.py",
      ],
      [
        "Run summary",
        "March1finalrun/final_resultoutput/results/run_summary.json",
      ],
    ],
  },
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
    flow: [
      "Synthetic masks",
      "Selective scan",
      "Dice & surface Dice",
      "NIfTI export",
    ],
    note: "The CUDA test records loss, step latency and peak GPU memory. I compared predicted masks with synthetic references using a 2 mm boundary tolerance. A separate two-GPU script targets Dataset702 AbdomenMR with nnU-Net v2.",
    sources: [
      ["Synthetic evaluation", "run_pipeline.py"],
      ["AbdomenMR script", "scripts/train_AbdomenMR.sh"],
    ],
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
      "On Infosys Springboard Team 1, I led the integration of the pricing models with the Flask API and dashboard. We used SQLAlchemy for data access, JWT for authentication and ApexCharts for the interface. The project documentation reports more than 100,000 orders.",
    result:
      "The dashboard compares ten regressors and shows a 30-day forecast. Eight pricing strategies cover decisions such as matching a competitor or protecting a margin. Users can model a cost increase before exporting a PDF, Excel or CSV report.",
    stack: [
      "Flask",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "Extra Trees",
      "SQLAlchemy",
      "ApexCharts",
      "Docker",
      "pytest",
    ],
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
    flow: [
      "Daily orders",
      "Demand forecast",
      "Margin checks",
      "Price scenarios",
    ],
    note: "To test demand forecasting, the training script keeps the last 20% of days for evaluation. It shifts sales history before calculating rolling averages so today’s sales cannot enter today’s features. The team organized the API into 15 Flask blueprints and wrote pytest checks for authentication, pricing and reporting.",
    sources: [
      ["Forecast training", "src/train_demand_forecast.py"],
      ["Pricing rules", "app/services/pricing_strategy_engine.py"],
      ["API registration", "app/__init__.py"],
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
    stack: [
      "Next.js",
      "FastAPI",
      "Gemini 2.5 Flash",
      "TypeScript",
      "PyMuPDF",
      "python-docx",
      "Pydantic",
    ],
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
    flow: ["PDF, DOCX or TXT", "Context review", "Manual decisions", "Export"],
    note: "FastAPI keeps document records in memory and calls Gemini 2.5 Flash for contextual analysis. The reviewer can adjust the confidence threshold, question an omission and download a JSON report alongside the redacted PDF. A person still needs to check the output for missed details.",
    sources: [
      ["Review controls", "src/app/review/page.tsx"],
      ["Document API", "backend/main.py"],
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
      "The customer can refresh availability after an HTTP 409 conflict. Staff can manage businesses, offers and bookings in separate admin views.",
    stack: ["TypeScript", "React", ".NET 8", "EF Core", "PostgreSQL"],
    images: [
      [
        "booking",
        "Smart Offer marketplace, captured locally without a connected inventory service.",
      ],
    ],
    flow: [
      "Read capacity",
      "Reserve a slot",
      "Check version",
      "Commit or retry",
    ],
    note: "Each slot has a version field. If two requests read the same version, the first successful write changes it. EF Core detects the stale write and the booking service rolls back the second transaction. The API returns a conflict instead of silently accepting both requests.",
    sources: [
      ["Transaction logic", "Backend/Services/BookingService.cs"],
      [
        "Version field",
        "Backend/Data/Configurations/OfferSlotConfiguration.cs",
      ],
    ],
  },
  {
    name: "Aurentra",
    category: "Interaction design · May 2026",
    group: "Systems",
    repo: "Aurentra",
    summary:
      "A studio website for exploring AI automation, web and mobile apps, and custom business software.",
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
    note: "I designed a path from the first product animation to a service inquiry. The site separates the motion controls from the page content so the same transitions can be reused across routes.",
    sources: [
      ["Homepage", "app/page.tsx"],
      ["Service catalog", "lib/site-data.ts"],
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
    stack: ["React", "Redux", "Express", "MongoDB", "Mongoose", "JWT"],
    note: "Express middleware verifies the bearer token for protected requests. Mongoose models separate user accounts, student records and tasks. The backend includes model, authentication and integration tests.",
    sources: [
      ["Authentication", "backend/middleware/authMiddleware.js"],
      ["Integration tests", "backend/test/integrationTest.js"],
    ],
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
    note: "The study used an 80/20 train and test split. The analysis examined 100 examples with SHAP to see how frequency, chord length, angle of attack, flow velocity and displacement thickness affected the estimates.",
    sources: [
      ["Test metrics", "metrics_summary.md"],
      ["Explanation report", "xai_analysis_report.md"],
    ],
  },
  {
    name: "RAPID-100",
    category: "Speech & NLP · Prototype",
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
    flow: [
      "Audio",
      "Transcription",
      "Incident & severity",
      "Dispatcher review",
    ],
    note: "The service loads Whisper Tiny when available and uses scripted transcripts in fallback mode. The repository includes 25 sample calls with incident, severity and location labels. They support testing the interface, not claims about real emergency response times.",
    sources: [
      ["Transcription service", "backend/services/transcription_service.py"],
      ["Sample calls", "backend/dataset/emergency_calls_dataset.csv"],
    ],
  },
  {
    name: "Evo Academy",
    category: "Learning tools · Prototype",
    group: "AI / ML",
    summary:
      "A study tool that turns PDFs and class notes into guided practice.",
    problem:
      "A generic chatbot can drift away from the material a student needs to review.",
    approach:
      "I split notes into passages, embedded them and retrieved relevant excerpts before generating an answer. The prototype connects a Next.js study interface to a FastAPI service.",
    result:
      "Students can ask questions about a document and generate practice quizzes. I still need to evaluate retrieval quality and how well the recommendations help learners.",
    stack: ["Next.js", "FastAPI", "LangChain", "Vector search"],
  },
  {
    name: "API documentation & testing",
    category: "Developer tools · Prototype",
    group: "Systems",
    summary:
      "An interactive workspace for exploring endpoints, testing requests and reviewing load-test results.",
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
    category: "Systems · Prototype",
    group: "Systems",
    summary:
      "Coordinating specialized agents for controlled security simulations.",
    problem:
      "A defensive exercise can involve multiple tools that each handle one part of the workflow.",
    approach:
      "I explored how to separate defensive tasks across agents and coordinate them through a Python service.",
    result:
      "The prototype design combines a REST interface with isolated simulation tasks. Its scope is controlled exercises.",
    stack: ["Python", "FastAPI", "Docker"],
  },
];
