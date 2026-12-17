export const profile = {
  name: "Sravan Potnuru",
  title: "AI/ML Engineer & Full-Stack Developer",
  tagline:
    "Building production-grade AI, computer vision, and GenAI-powered applications.",
  summary:
    "AI/ML Engineer with 2 years of experience building production machine learning, deep learning, computer vision, and Generative AI systems. Shipped a real-time video analytics platform processing 20+ live CCTV streams (YOLO, InsightFace, NVIDIA Triton, AWS Kinesis Video Streams) and cut end-to-end latency 83%. Builds RAG, knowledge-graph, and multi-agent systems (Neo4j, FastAPI, orchestrator and sub-agents) for a US client's enterprise AI. In personal R&D, built a WebRTC voice agent (STT/TTS) and explores LLM post-training (LoRA, CPT). Also builds full-stack applications (React, Spring Boot) and published a pip-installable LLM observability SDK on PyPI.",
  availability:
    "Currently full-time at Parabola9 — open to new full-time roles as well as freelance / contract engagements.",
  location: "Mangalagiri, India",
  resumeUrl: "/Sravan_Potnuru_Resume.pdf",
  photo: "/profile.png",
  contact: {
    email: "sravanpotnuru24@gmail.com",
    phone: "+91 9391872342",
    phoneHref: "+919391872342",
    linkedin: "https://www.linkedin.com/in/sravan-potnuru",
    github: "https://github.com/sravancipher",
  },
};

const MAIL_SUBJECT = "Let's connect";
const MAIL_BODY = "Hi Sravan,\n\nI'd like to connect regarding a potential opportunity.\n\n";

export const mailtoHref = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
  MAIL_SUBJECT
)}&body=${encodeURIComponent(MAIL_BODY)}`;

export const roles = [
  "AI/ML Engineer",
  "GenAI & LLM Systems",
  "Full-Stack Developer",
];

export const services = [
  {
    title: "AI/ML & Computer Vision Systems",
    description:
      "Real-time object detection, multi-object tracking and face recognition pipelines for video analytics and surveillance use cases.",
    tags: ["YOLO", "BoT-SORT", "InsightFace", "Triton Inference Server"],
  },
  {
    title: "GenAI & LLM-Powered Applications",
    description:
      "Retrieval-augmented generation, semantic search, knowledge-graph-backed assistants and real-time voice agents that turn unstructured content and conversations into answers.",
    tags: ["RAG", "LangGraph", "Semantic Search", "Neo4j", "Qdrant", "pgvector", "Voice Agents"],
  },
  {
    title: "LLM Fine-Tuning & Evaluation",
    description:
      "Hands-on fine-tuning of open models — supervised fine-tuning, LoRA and continued pre-training — measured against evaluation accuracy to see what actually moves the needle.",
    tags: ["LoRA", "SFT", "Continued Pre-Training", "PyTorch", "RunPod"],
  },
  {
    title: "Agentic AI & MCP Integrations",
    description:
      "Multi-agent orchestration, persona routing and Model Context Protocol servers that plug AI products into the tools people already use, such as Microsoft Teams and Copilot.",
    tags: ["Multi-Agent Orchestration", "LangGraph", "MCP", "Microsoft Copilot", "Microsoft Teams"],
  },
  {
    title: "Backend & API Engineering",
    description:
      "Production microservices and REST APIs that power AI inference, data ingestion and application logic at scale, with webhook and real-time WebRTC integrations.",
    tags: ["FastAPI", "Spring Boot", "REST APIs", "Microservices", "WebRTC", "Webhooks"],
  },
  {
    title: "Cloud Infrastructure & MLOps",
    description:
      "Serverless ingestion pipelines, containerized model serving and GPU deployment across AWS and Akash Network.",
    tags: ["AWS Lambda", "Kinesis", "Docker", "EC2", "Akash Network"],
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "End-to-end products with React front ends, Spring Boot / FastAPI back ends and MySQL, including auth and account flows.",
    tags: ["React", "Spring Boot", "MySQL"],
  },
  {
    title: "Data Pipelines & ETL",
    description:
      "Ingestion and transformation pipelines that bring enterprise data sources into a structured, queryable form.",
    tags: ["Azure Data Factory", "Apache NiFi", "Databricks"],
  },
  {
    title: "LLM Observability & Dev Tooling",
    description:
      "Logging, root-cause analysis and alerting for AI-backed apps, shipped as a pip-installable SDK, with CI/CD pipelines and load testing to keep releases safe.",
    tags: ["PyPI SDK", "GitHub Actions", "Ruff", "Locust"],
  },
];

export const techStack = [
  { category: "Languages", items: ["Python", "Java", "JavaScript", "SQL"] },
  {
    category: "Computer Vision",
    items: [
      "YOLO",
      "BoT-SORT",
      "InsightFace (Buffalo)",
      "OpenCV",
      "Object Detection",
    ],
  },
  {
    category: "ML & Deep Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "pandas",
      "NLP",
      "Speech-to-Text (faster-whisper, NVIDIA Parakeet)",
      "Text-to-Speech (Kokoro)",
    ],
  },
  {
    category: "GenAI & LLMs",
    items: [
      "LLM Fine-Tuning",
      "LoRA",
      "Continued Pre-Training",
      "RAG",
      "AI Agents (LangGraph)",
      "Multi-Agent Orchestration",
      "Model Context Protocol (MCP)",
    ],
  },
  {
    category: "Backend",
    items: [
      "FastAPI",
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "WebRTC",
      "Webhooks",
    ],
  },
  { category: "Frontend", items: ["React JS", "HTML", "CSS", "Bootstrap"] },
  {
    category: "Cloud Platforms",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS Lambda",
      "Kinesis Video Streams",
      "Azure Data Factory",
      "Azure DevOps",
      "Akash Network (GPU)",
    ],
  },
  {
    category: "MLOps & DevOps",
    items: [
      "MLOps (model serving)",
      "NVIDIA Triton",
      "TensorRT",
      "Inference Optimization",
      "Docker",
      "GitHub Actions (CI/CD)",
      "Ruff",
    ],
  },
  {
    category: "Databases",
    items: [
      "Qdrant",
      "pgvector",
      "MySQL",
      "PostgreSQL",
      "Neo4j (Cypher)",
    ],
  },
  {
    category: "Data & Analytics",
    items: ["Databricks", "Azure Data Factory", "Apache NiFi"],
  },
  { category: "Testing & Performance", items: ["Locust (load testing)"] },
  {
    category: "Tools",
    items: [
      "Git",
      "Postman",
      "Microsoft Power Automate",
      "Microsoft Teams",
      "Microsoft Copilot",
      "Jupyter",
      "VS Code",
    ],
  },
];

export const experience = [
  {
    role: "AI/ML Engineer",
    org: "Parabola9",
    period: "Dec 2024 – Present",
    location: "Mangalagiri, India",
    bullets: [
      "Co-developed a real-time video analytics platform processing 20+ live CCTV streams at 5 FPS with 10-second end-to-end event latency, using FastAPI microservices and GPU-based computer vision inference.",
      "Fully automated footage ingestion for 20+ cameras (zero manual steps) with a serverless pipeline on AWS Lambda, Kinesis Video Streams, and S3.",
      "Cut end-to-end latency 83% (60 s → 10 s) by serving YOLO and InsightFace models on NVIDIA Triton Inference Server with TensorRT, FP16, and dynamic batching across 20+ concurrent streams.",
      "Built a PyTorch computer vision pipeline (YOLO, BoT-SORT, InsightFace, OpenCV) for real-time object detection, person tracking, and face recognition, reaching 80% accuracy.",
      "Implemented face recognition matching and clustering with face embeddings stored in a vector database.",
      "Containerized and deployed 5+ AI microservices with Docker on AWS EC2.",
      "Delivered a real-time warehouse surveillance system detecting PPE violations and security events across 20+ cameras.",
      "Collaborate with the CTO and co-founders on project planning, architecture decisions, and status updates.",
      "Reduced infrastructure cost by serving production GPU inference on Akash Network (Linux/AMD64).",
    ],
  },
  {
    role: "AI/ML Engineer",
    org: "Parabola9 – US Enterprise Client Project",
    period: "Feb 2026 – Present",
    location: "Mangalagiri, India",
    bullets: [
      "Built Azure Data Factory ETL pipelines ingesting Azure DevOps work items and Azure File Share documents into Bronze/Silver/Gold layers, expanding AI knowledge coverage.",
      "Built FastAPI APIs for enterprise document ingestion and semantic retrieval, grounding Generative AI answers for internal business users.",
      "Building a RAG assistant over SAP data and enterprise documents for the client's Enterprise AI Harness, built on a semantic layer and knowledge graphs.",
      "Redesigned Neo4j knowledge-graph pipelines (Cypher) powering enterprise RAG search across internal documentation, improving retrieval relevance.",
      "Converted the product into Model Context Protocol (MCP) servers and exposed them to Microsoft Copilot.",
      "Contributed to integrating the applications with Microsoft Teams.",
      "Developed persona routers, based on the plugin concept, that automatically route users to the right persona from their profile.",
      "Built auto persona selection with sub-agents: business users rarely know which expertise their problem needs, so an orchestrator agent decides which personas are required, invokes the matching sub-agents, and streams and manages their responses efficiently.",
      "Designed an in-app survey and feedback feature modeled on Claude's session feedback prompt (\"How is Claude doing this session?\").",
      "Evaluated LLM-backed APIs with Locust load tests, measuring p50, p95, and p99 latency and error rates to find performance bottlenecks before production release.",
    ],
  },
];

export const featuredProjects = [
  {
    slug: "video-intelligence-platform",
    name: "Video Intelligence & CCTV Analytics Platform",
    kind: "Professional work — Parabola9",
    summary:
      "Production video-analytics platform turning 20+ live CCTV streams into real-time detection, tracking and event alerts.",
    tech: [
      "FastAPI",
      "AWS Lambda",
      "Kinesis Video Streams",
      "S3",
      "NVIDIA Triton",
      "YOLO",
      "BoT-SORT",
      "InsightFace",
      "OpenCV",
      "Vector Database",
      "Docker",
      "AWS EC2",
      "Akash Network",
      "Apache NiFi",
    ],
    problem:
      "Facilities relying on live CCTV had no automated way to detect security events, PPE non-compliance, or track individuals across multiple concurrent camera streams in real time — visibility depended on manual monitoring of raw footage.",
    solution:
      "Designed and deployed a production video-intelligence platform that ingests 20+ live CCTV streams, runs real-time computer-vision inference (person detection, multi-object tracking, face recognition) and flags security and PPE-compliance events automatically, served through containerized, GPU-accelerated microservices.",
    contribution:
      "Built the serverless ingestion pipeline (AWS Lambda, Kinesis Video Streams, S3) and a parallel real-time ingestion path with Apache NiFi; optimized model serving on NVIDIA Triton Inference Server for concurrent multi-stream inference; developed the computer-vision pipeline combining YOLO, BoT-SORT, InsightFace and OpenCV for detection, tracking and face recognition, with face-embedding matching and clustering backed by a vector database; containerized 5+ AI microservices on Docker/EC2; and built the PPE-compliance detection platform for a government-facility client — collaborating directly with the company's CEO and CTO on architecture and deployment decisions.",
    outcome:
      "Fully automated footage ingestion for 20+ cameras with zero manual steps, and real-time event detection at 5 FPS with 10-second end-to-end latency across concurrent streams. Serving models on Triton with TensorRT, FP16 and dynamic batching cut end-to-end latency 83% (60 s to 10 s); the computer-vision pipeline reached 80% accuracy; containerization cut deployment time; and moving GPU inference to Akash Network reduced infrastructure cost.",
  },
  {
    slug: "sap-ai-chat-assistant",
    name: "AI Chat Assistant on Enterprise SAP Data",
    kind: "Client project — US Enterprise Client",
    summary:
      "An AI-powered chat assistant that gives business users conversational access to enterprise SAP data, backed by a Databricks semantic layer.",
    tech: [
      "FastAPI",
      "Databricks",
      "Azure Data Factory",
      "Semantic Layer",
      "AI Agents",
      "Multi-Agent Orchestration",
      "Neo4j",
      "MCP",
      "Microsoft Teams",
      "Locust",
    ],
    problem:
      "Business users needed a way to ask questions of enterprise SAP data directly, instead of relying on manual reporting or someone else querying raw tables for them — with data scattered across multiple source systems.",
    solution:
      "Building an AI-powered chat assistant on top of SAP-sourced business data: ETL pipelines bring data from multiple sources into Databricks tables through a Bronze/Silver/Gold pipeline, a semantic layer sits on top of those tables to give the agent structured context, and the chat agent uses that layer to answer business questions conversationally.",
    contribution:
      "Contracted as an AI engineer on the engagement, working across backend systems — developing the FastAPI APIs, building the Azure Data Factory ETL pipelines that ingest Azure DevOps and Azure File Share data into Databricks, contributing to the semantic layer over those tables, and working on the conversational agent logic alongside the engineering team. Beyond the core assistant: converted the product into Model Context Protocol (MCP) servers exposed to Microsoft Copilot, contributed to the Microsoft Teams integration, built persona routers that send users to the right persona based on their profile, built auto persona selection where an orchestrator agent decides which personas a business problem needs, invokes the matching sub-agents and streams and manages their responses, redesigned the Neo4j knowledge-graph pipelines behind enterprise search, and designed an in-app survey and feedback feature. Also ran Locust load tests measuring p50/p95/p99 latency and error rates to catch performance bottlenecks ahead of production.",
    outcome:
      "A chat assistant that gives business users direct, conversational access to SAP-sourced enterprise data grounded in a structured semantic layer rather than raw table lookups, with backend scalability validated under load ahead of production rollout.",
  },
  {
    slug: "logiq",
    name: "LogIQ — AI-Powered Observability Platform",
    kind: "Independent project",
    summary:
      "A multi-tenant observability platform that ingests application logs via a lightweight Python SDK and uses AI to surface root-cause analysis, service health, and automated alerts.",
    tech: [
      "FastAPI",
      "PostgreSQL",
      "React",
      "Multi-Provider LLMs",
      "Python SDK (PyPI)",
      "Cloud Webhooks (AWS/Azure/GCP)",
      "Microsoft Power Automate",
      "GitHub Actions",
    ],
    liveUrl: "https://logiq.thetechvoyager.in/",
    extraLinks: [
      {
        label: "SDK on PyPI",
        url: "https://pypi.org/project/project-monitor-sdk/",
      },
    ],
    liveNote:
      "Applications integrate via the pip-installable project-monitor-sdk Python package (published on PyPI), or via native AWS/Azure/GCP alert webhooks.",
    problem:
      "Teams integrating AI or backend services into their applications need a way to monitor logs, understand root causes, and get alerted when something breaks — without standing up and maintaining a full observability stack themselves.",
    solution:
      "Built LogIQ, a multi-tenant observability platform: applications ship structured logs to a FastAPI + PostgreSQL backend through a lightweight Python SDK, or through native AWS/Azure/GCP alert webhooks normalized into the same log model. The backend computes per-service health, generates AI-assisted root-cause analysis — backed by a choice of LLM providers (Ollama, OpenAI-compatible, Azure OpenAI, Anthropic, or AWS Bedrock) with a rule-based fallback when AI is disabled or unavailable — and can alert over Slack, email, or Microsoft Teams (via Microsoft Power Automate workflows). A debugging chat assistant helps pinpoint the source file behind an error, and a React dashboard covers log exploration, AI insights, per-service health, and integration management.",
    contribution:
      "Designed and built the system end-to-end: the log-ingestion API with idempotent, cursor-paginated querying; the multi-provider AI root-cause-analysis engine with automatic rule-based fallback; per-project LLM and alert-channel configuration so each project can use its own provider or notification channels; the cloud-webhook normalizer that ingests native AWS/Azure/GCP alerts into the same log model; the background worker that drives automatic health-check alerting; the debugging chat assistant that identifies the source error file; multi-channel alerting including Microsoft Teams through Power Automate workflows; the React dashboard; the installable Python SDK client applications use to ship logs, published on PyPI; and GitHub Actions CI/CD pipelines with Ruff linting, automated checks, security-issue flagging and a deployment stage.",
    outcome:
      "A working, deployed observability platform — live at logiq.thetechvoyager.in and validated end-to-end on a real project — that turns raw application logs into AI-generated root-cause analysis and proactive alerts instead of manual log-diving, with support for five different LLM providers so it can adapt to whichever one a team already uses.",
  },
  {
    slug: "parabot",
    name: "ParaBot — AI Chat & File Summarizer",
    kind: "Independent project",
    summary:
      "A Gemini-powered assistant that summarizes and answers questions over text, images, PDFs and websites.",
    tech: ["FastAPI", "React", "OCR", "Gemini"],
    repoUrl: "https://github.com/sravancipher/ChatBot_LLM",
    problem:
      "Users needed a single assistant that could answer questions and summarize content across very different formats — plain text, images, PDFs and websites — instead of juggling separate tools for each.",
    solution:
      "Built an AI chat assistant that ingests text, images, PDFs and website content and provides summarization and Q&A over it, powered by the Gemini API.",
    contribution:
      "Built the React front end and the FastAPI back end, integrated OCR for image/PDF text extraction, and connected the Gemini-powered summarization and Q&A pipeline.",
    outcome:
      "A working multi-format GenAI assistant, open-sourced on GitHub, demonstrating end-to-end application development from ingestion through UI.",
  },
  {
    slug: "screensaga",
    name: "ScreenSaga — Full-Stack OTT Platform",
    kind: "Independent project",
    summary:
      "A full-stack streaming platform with real authentication, watchlists, continue-watching and a feedback system.",
    tech: ["React JS", "Spring Boot", "REST APIs", "MySQL", "SMTP"],
    repoLinks: [
      { label: "Frontend Code", url: "https://github.com/sravancipher/screensaga_frontend" },
      { label: "Backend Code", url: "https://github.com/sravancipher/screensaga_springboot" },
    ],
    problem:
      "Needed to prove out a complete, production-style full-stack product — not just a UI — covering real user authentication, content browsing and personalization end to end.",
    solution:
      "Built a full-stack OTT platform for movies and web series with personalized watchlists, season/episode selection, a Continue Watching feature, a feedback system, and secure authentication (email verification, password reset, account deletion).",
    contribution:
      "Built both the React front end and the Spring Boot REST API back end, including the MySQL schema, JSON APIs, and SMTP-driven email confirmation flows for authentication.",
    outcome:
      "A complete full-stack OTT platform, with source code for both the front end and the back end on GitHub, demonstrating full-stack ownership from database design to UI polish.",
  },
  {
    slug: "stress-prediction",
    name: "Stress Prediction from Sleep Patterns",
    kind: "Independent project",
    summary:
      "A machine learning model that predicts stress levels from sleep data and surfaces wellness suggestions through a Streamlit interface.",
    tech: ["Python", "Machine Learning", "Streamlit"],
    repoUrl: "https://github.com/sravancipher/mini_project",
    problem:
      "People often have no easy way to gauge how their sleep patterns are affecting their stress levels, or get simple, practical guidance on what to do about it.",
    solution:
      "Built a machine learning model that predicts stress levels from sleep data, with a Streamlit interface where users can enter their own data and get wellness suggestions back.",
    contribution:
      "Built the ML model and the Streamlit interface end-to-end as an independent project.",
    outcome:
      "A working, interactive tool that turns raw sleep data into a stress-level estimate and practical wellness suggestions.",
  },
];

export const education = [
  {
    degree: "B.Tech — Computer Science Engineering",
    school: "RGUKT IIIT Nuzvid",
    period: "2021 – 2025",
    detail: "CGPA: 9.0",
  },
  {
    degree: "Pre-University Course (Intermediate)",
    school: "RGUKT IIIT Nuzvid",
    period: "2019 – 2021",
    detail: "CGPA: 9.62",
  },
  {
    degree: "Secondary School (SSC)",
    school: "Government High School, Srikakulam",
    period: "2018 – 2019",
    detail: "CGPA: 10",
  },
];

export const research = [
  {
    title: "LLM Fine-Tuning on a Qwen 2B Model",
    status: "In progress",
    featured: true,
    metric: { from: "38%", to: "44%", label: "evaluation accuracy after continued pre-training" },
    description:
      "Ran fine-tuning experiments on a Qwen 2B model using RunPod GPUs. Supervised fine-tuning (SFT) did not meet the accuracy goal, so I shifted to continued pre-training (CPT) on the base model, which raised evaluation accuracy from 38% to 44%. I then analyzed why the gain was limited, tuned the training recipes, and am retraining with revised configs.",
    tags: ["LoRA", "SFT", "Continued Pre-Training", "RunPod", "Evaluation"],
  },
  {
    title: "AI Operator",
    status: "Building",
    description:
      "An AI agent that audits work against company rules and makes corrections through an approval workflow, so a human signs off before any change lands.",
    tags: ["AI Agents", "Approval Workflow"],
  },
  {
    title: "Agentic AI Testing Platform",
    status: "Building",
    description:
      "A testing platform for agents, plus research into standard communication protocols that let a testing agent talk to many different agents.",
    tags: ["Agentic AI", "Agent Protocols", "Testing"],
  },
  {
    title: "Voice Agent for Customer Calls",
    status: "Built",
    description:
      "A voice agent that handles customer product-issue calls on the business side with no human picking up. A live call path runs over WebRTC and webhooks, speech is transcribed with STT models (browser-native, faster-whisper, NVIDIA Parakeet), an agent acts as the business representative and asks follow-up questions, and replies are spoken back through Kokoro TTS.",
    tags: ["WebRTC", "Webhooks", "faster-whisper", "NVIDIA Parakeet", "Kokoro TTS"],
  },
  {
    title: "Organization-Level Memory Layer",
    status: "Researching",
    description:
      "Researching a shared memory layer for enterprise AI, with access control modeled on SharePoint ACLs, and drafting its implementation plan.",
    tags: ["Enterprise AI", "Access Control", "Memory"],
  },
  {
    title: "CI/CD for Personal Projects",
    status: "Shipped",
    description:
      "GitHub Actions pipelines with Ruff linting, automated CI checks, security-issue flagging and a continuous-deployment stage.",
    tags: ["GitHub Actions", "Ruff", "CI/CD"],
  },
];

export const honors = [
  "Achieved NCC \"B\" and \"C\" Certificates.",
  "Received Certificate of Participation and Certificate of Appreciation, National Level Techno Management Fest.",
];
