export const projects = [
  {
    name: "Droplet analysis",
    category: "Computer vision",
    art: "drops",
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
    art: "signal",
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
