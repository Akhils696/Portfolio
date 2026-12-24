export const experiments = [
  {
    area: "Embedded systems",
    studies: [
      [
        "Waste-collection visit recorder",
        "Design & simulation",
        "I designed an Arduino Nano logger to associate a collection point with a verified visit. My design explores how to reject stale location data and retain a local record when connectivity drops. The work covers firmware simulation and PCB checks. Physical field tests and cellular uploads are still open.",
      ],
      [
        "Motion-triggered indicator",
        "Prototype",
        "An ESP32 reads an MPU6050 motion sensor over I²C and changes an LED’s state when it detects a shake.",
      ],
    ],
  },
  {
    area: "Vision & retrieval",
    studies: [
      [
        "MotionInTheWild",
        "Experiment",
        "I explored how OpenCV can distinguish animal movement from changes in the background and track motion across frames.",
      ],
      [
        "Document search with Milvus",
        "Experiment",
        "A React search interface pairs LangChain and OpenAI embeddings with Milvus to find passages by meaning.",
      ],
      [
        "LangChain101",
        "Workshop",
        "I explored local language models with Ollama, retrieval with Chroma and FAISS, and ways to expose a query through Streamlit or FastAPI.",
      ],
      [
        "Dataset bias visualizer",
        "Concept",
        "A proposed inspection view for exploring feature correlations, comparing training and test splits and checking whether model performance varies across groups.",
      ],
    ],
  },
  {
    area: "Campus & community",
    studies: [
      [
        "TeamForge",
        "Course project in development",
        "A team finder for students looking for collaborators. The plan pairs Next.js and Supabase authentication with Vitest and Playwright checks in GitHub Actions.",
      ],
      [
        "Lost and Found",
        "Backend prototype",
        "A Node.js and Express service for campus item reports, with PostgreSQL through Supabase, JWT authentication and Socket.IO updates.",
      ],
      [
        "Ahaar",
        "Mobile prototype",
        "A campus delivery app exploring how to package a React interface for Android with Capacitor and Firebase Authentication.",
      ],
      [
        "World Banquet",
        "Prototype",
        "I modeled the handoff from food donor to collection agent with Express, MongoDB and Mongoose.",
      ],
    ],
  },
  {
    area: "Product design & early builds",
    studies: [
      [
        "Turtle Tribe",
        "Brand concept",
        "A menswear concept exploring how product positioning and price ranges could shape a first collection of shirts and T-shirts.",
      ],
      [
        "Clothing storefront",
        "Design study",
        "I mapped the journey from sign-in and cart management to orders and Razorpay checkout in a React and Node.js storefront.",
      ],
      [
        "Restaurant reservations",
        "Interface study",
        "Menu browsing and reservation pages built around HTML, CSS and JavaScript in Electron.",
      ],
      [
        "Turf booking",
        "Prototype",
        "An early React and Firebase study of sign-in and protected booking screens.",
      ],
      [
        "Desktop and Java exercises",
        "Practice",
        "I explored a Tkinter interface for the FLAMES name game, drew Java class diagrams in PlantUML and studied the Spring PetClinic sample to learn Spring Boot.",
      ],
    ],
  },
];

export const skills = [
  [
    "Programming",
    "Python, TypeScript, JavaScript, C#, Java, C, Embedded C and shell scripting.",
    "ShadowFox exercises",
    "https://github.com/Akhils696/ShadowFox",
  ],
  [
    "Applied ML",
    "Regression, forecasting, feature engineering, SHAP and time-based evaluation.",
    "Compare model errors",
    "#airfoil-demo",
  ],
  [
    "Computer vision",
    "OpenCV, SAM3, CNNs, Grad-CAM, PyTorch and nnU-Net.",
    "Inspect the atomizer pipeline",
    "https://github.com/Akhils696/sam3-cnn-shap-droplet-pipeline",
  ],
  [
    "Language & retrieval",
    "Speech recognition, entity extraction, Gemini, LangChain, embeddings, Weaviate and Milvus.",
    "Explore document review",
    "https://github.com/Akhils696/TrustLens-Sprint-Four-Hack",
  ],
  [
    "Web engineering",
    "React, Next.js, Node.js, Express, FastAPI, Flask, .NET and WebSockets.",
    "Explore reservation logic",
    "https://github.com/Akhils696/Smart-offer-slot-booking-system",
  ],
  [
    "Storage & data",
    "PostgreSQL, SQLite, MongoDB, Mongoose, SQLAlchemy and Firebase.",
    "See Student Planner",
    "https://github.com/Akhils696/Student-Manager",
  ],
  [
    "Embedded systems",
    "Arduino, ESP32, I²C, GPS, RFID and PCB design in KiCad.",
    "Browse prototypes",
    "#experiments",
  ],
  [
    "Compute & delivery",
    "CUDA, Linux, Conda, PBS, Docker, Vercel, GitHub Actions, pytest and Postman.",
    "Review the pricing stack",
    "https://github.com/Akhils696/Price-Pilot-AI",
  ],
  [
    "Validation",
    "Grouped splits, data leakage checks, Dice, surface Dice and model error analysis.",
    "Read the research notes",
    "#research",
  ],
];
