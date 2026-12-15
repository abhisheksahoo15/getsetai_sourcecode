import { useState, useMemo, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Search,
  BookOpen,
  Download,
  FileText,
  Users,
  Building2,
  Tag,
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Calendar,
  Hash,
  Globe,
} from "lucide-react";

export const Route = createFileRoute("/digital-library")({
  head: () => ({
    meta: [
      { title: "Digital Library — GetSetAI Innovations" },
      {
        name: "description",
        content:
          "Browse and access peer-reviewed research papers published through GetSetAI Innovations' Digital Library. Search by paper ID, title, author, or domain.",
      },
      { property: "og:title", content: "Digital Library — GetSetAI Innovations" },
      {
        property: "og:description",
        content:
          "Explore AI & ML research papers published by students and researchers through GetSetAI Innovations.",
      },
    ],
  }),
  component: DigitalLibraryPage,
});

/* ─────────────────────────── DATA ─────────────────────────── */

interface Author {
  name: string;
  email?: string;
  role: "Corresponding" | "Co-Author" | "Guide / Faculty";
  details?: string;
}

interface ResearchPaper {
  id: string;
  title: string;
  domain: string;
  institution: string;
  state: string;
  city: string;
  guide?: string;
  department?: string;
  submittedOn: string;
  publishedOn: string;
  authors: Author[];
  abstract: string;
  keywords: string[];
  pdfUrl: string;
}

const PAPERS: ResearchPaper[] = [
  {
    id: "GSA-2026-001",
    title: "AI-Powered Career and Placement Prediction System",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Nidhi Chandrakar (Assistant Professor & Project Guide)",
    department: "Computer Science and Engineering (AI & ML)",
    submittedOn: "November 22, 2026",
    publishedOn: "25th November 2026",
    authors: [
      {
        name: "Yashashwi Sahu",
        email: "yashashwisahu74@gmail.com",
        role: "Corresponding",
        details: "Roll No.: 301410923124 | Enrollment No.: CD7704",
      },
      {
        name: "Tanisha Yadav",
        email: "ty1830192@gmail.com",
        role: "Co-Author",
        details: "Roll No.: 301410923109 | Enrollment No.: CD7735",
      },
      {
        name: "Nidhi Chandrakar",
        email: "nidhichandrakar@sstc.ac.in",
        role: "Guide / Faculty",
        details: "Assistant Professor & Project Guide",
      },
    ],
    abstract:
      "In an increasingly competitive academic and professional environment, selecting an appropriate career path and understanding potential employment opportunities have become significant challenges for students. Students may find it difficult to assess how their academic performance, qualifications, technical competencies, and personal interests align with the requirements of different career domains and employers. This research paper proposes an AI-Powered Career and Placement Prediction System that applies Artificial Intelligence (AI) and Machine Learning (ML) techniques to support data-driven career guidance and placement assessment. The proposed platform is designed to collect and analyse student profile information, including academic records, cumulative grade point average (CGPA), qualifications, technical skills, and career interests. Based on the analysed information, the system aims to recommend relevant career options and estimate placement prospects through suitable machine learning models, subject to the availability, quality, and representativeness of historical placement data. In addition, the system is intended to help students recognise their strengths and identify skill gaps that may affect their career readiness. These insights can guide students in prioritising skill development and improving their employability. The proposed system seeks to provide a centralised, accessible, and personalised support platform for career planning and placement preparation.",
    keywords: [
      "Artificial Intelligence",
      "Machine Learning",
      "Career Guidance",
      "Placement Prediction",
      "Student Profile Analysis",
      "Career Recommendation",
      "Employability",
    ],
    pdfUrl: "https://drive.google.com/open?id=1xGwmoCKIRY3WistcI1q9JoadBNVmnXga",
  },
  {
    id: "GSA-2026-002",
    title: "STUDY MATE: AI-POWERED EXAM ASSISTANCE PLATFORM",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Raipur / Bhilai",
    guide: "Mrs. Monika Vishwakarma — Assistant Professor",
    department: "Computer Science and Engineering (AIML)",
    submittedOn: "November 22, 2026",
    publishedOn: "25th November 2026",
    authors: [
      {
        name: "Astha Chhablani",
        email: "asthachhablani05@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Anushka Sharma",
        email: "anushka.sharma181004@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Areen Pandey",
        email: "pandeyareen553@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Noopur Deshmukh",
        email: "noopurskd0605@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Mrs. Monika Vishwakarma",
        email: "monikavishwakarma@sstc.ac.in",
        role: "Guide / Faculty",
        details: "Assistant Professor",
      },
    ],
    abstract:
      "Students who are preparing for exams usually study from many places at once: textbooks, class notes, PDF files and their own summaries. Turning all of that into short notes, finding the important topics, making practice questions and planning revision takes a lot of time. Study Mate is an AI-based exam helper that brings all these jobs into one place. A student can upload their own files, and the system pulls out the text while remembering which page it came from. It can then write notes, answer questions about the file and show the page number for the answer, make quizzes and flashcards, explain topics, draw mind maps and build a revision plan. When a student asks a question, the system first finds the matching lines in their own file and gives those lines to the AI model, so the answer stays close to the student's own material. Quizzes make the student recall what they learnt, and flashcards bring topics back for review again and again. This paper explains why we built Study Mate, what it is meant to do, what its parts are, how it is built, how it handles documents, and which technologies were used.",
    keywords: [
      "AI study assistant",
      "exam preparation",
      "document processing",
      "retrieval-augmented generation",
      "question answering",
      "active recall",
      "spaced repetition",
      "personalized learning",
    ],
    pdfUrl: "https://drive.google.com/open?id=1hdJ7e07e3X65oL47RJ7xxowFqd1d12ty",
  },
  {
    id: "GSA-2026-003",
    title:
      "AI Resume Screening System: An Explainable NLP and Weighted Multi-Criteria Framework for Automated Candidate Shortlisting",
    domain: "Artificial Intelligence & Machine Learning",
    institution:
      "Shri Shankaracharya Technical Campus, Bhilai, Chhattisgarh (Affiliated to CSVTU Bhilai)",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Mr. Ankit Katakwar, Assistant Professor (AI & AIML)",
    department:
      "B.Tech Computer Science and Engineering (Artificial Intelligence & Machine Learning)",
    submittedOn: "November 23, 2026",
    publishedOn: "25th November 2026",
    authors: [
      {
        name: "Mohammad Ismail Nizami",
        email: "mohammad.ismailnizami.work@gmail.com",
        role: "Corresponding",
        details: "Roll No.: 301410923062",
      },
      {
        name: "Aditya Sharma",
        email: "adityasharma@sspubhilai.com",
        role: "Co-Author",
        details: "Roll No.: 301410923008",
      },
      {
        name: "Sanju Chandrakar",
        email: "sanjuchandrakar@sspubhilai.com",
        role: "Co-Author",
        details: "Roll No.: 301410923092",
      },
      {
        name: "Tilok Dewangan",
        email: "tilokdewangan@sspubhilai.com",
        role: "Co-Author",
        details: "Roll No.: 301410923112",
      },
      {
        name: "Mr. Ankit Katakwar",
        email: "ankitkatakwar@sstc.ac.in",
        role: "Guide / Faculty",
        details: "Assistant Professor (AI & AIML)",
      },
    ],
    abstract:
      "Recruitment teams, staffing agencies, and campus placement cells routinely receive large numbers of applications for individual job openings. Reviewing every resume manually requires considerable time and frequently leads to inconsistent shortlisting when different evaluators interpret the same qualifications differently. Traditional Applicant Tracking Systems (ATS) attempt to streamline triage through rigid keyword searches, which overlook qualified candidates who express skills using synonyms and obscure why specific profiles rank above others. This paper presents the AI Resume Screening System, an explainable decision-support framework designed to assist preliminary candidate evaluation. The proposed architecture integrates a five-layer processing pipeline comprising a recruiter presentation interface, multi-format document text extraction, Natural Language Processing (NLP) text normalization and attribute extraction, a configurable weighted multi-criteria matching engine, and a relational data layer. Unlike opaque black-box classifiers, the scoring model computes a transparent relevance percentage while displaying criterion-level evidence of matched and missing qualifications. The system is designed around a Python and Flask web stack with spaCy/NLTK linguistic processing, scikit-learn similarity modeling, and SQLite/MySQL persistence.",
    keywords: [
      "artificial intelligence",
      "resume screening",
      "natural language processing",
      "applicant tracking system",
      "explainable matching",
      "TF-IDF",
      "weighted scoring",
      "recruitment decision support",
    ],
    pdfUrl: "https://drive.google.com/open?id=1WxaEixZJzrD6E2dqlkV7Z5TbVpyfAatQ",
  },
  {
    id: "GSA-2026-004",
    title:
      "Smart Community Management System: A Web-Based Platform for Resident Services, Security and Community Administration",
    domain: "Computer Science & Engineering",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Dr. Sonu Agarwal",
    department: "Computer Science and Engineering",
    submittedOn: "November 23, 2026",
    publishedOn: "12th December 2026",
    authors: [
      {
        name: "B. Bharadwaj",
        email: "bharadwajofficial21@gmail.com",
        role: "Corresponding",
        details: "University Roll No.: 301410924301",
      },
      {
        name: "Chaitanya Sahu",
        email: "chaitanyasahu13604@gmail.com",
        role: "Co-Author",
        details: "University Roll No.: 301410923040",
      },
      {
        name: "Ankita Dhruv",
        email: "ankitadhruv11a@gmail.com",
        role: "Co-Author",
        details: "University Roll No.: 301410923017",
      },
      {
        name: "Sahil Vishwakarma",
        email: "Sahilvishwakarma8319@gmail.com",
        role: "Co-Author",
        details: "University Roll No.: 301410923088",
      },
      {
        name: "Dr. Sonu Agarwal",
        email: "sonuagrawal@sspubhilai.com",
        role: "Guide / Faculty",
        details: "Project Guide",
      },
    ],
    abstract:
      "Residential societies, apartment complexes and gated communities still depend heavily on paper registers, notice boards, phone calls and messaging groups for daily administration. This causes delayed complaint resolution, poor visitor tracking, missed maintenance payments and a lack of transparency between residents and the management committee. In this research, we present the design and implementation of a Smart Community Management System (SCMS), a centralized web-based platform that brings resident management, complaint handling, visitor and security management, maintenance billing, notice broadcasting, facility booking, emergency alerts and reporting into a single application. The system follows a three-tier architecture with role-based access control for four types of users: administrator, resident, security guard and service staff. The paper describes the requirement analysis, system architecture, database design, module workflow and testing strategy of the proposed system, and compares it with the conventional manual approach. The proposed system is expected to reduce complaint turnaround time, improve visitor traceability and make financial records transparent and auditable.",
    keywords: [
      "smart community",
      "community management",
      "role-based access control",
      "visitor management",
      "complaint management",
      "web application",
      "digital governance",
      "Panchayat",
    ],
    pdfUrl: "https://drive.google.com/open?id=1JdTVLOC9eSxIFv0sMCMipBKbYWBJ93W5",
  },
  {
    id: "GSA-2026-005",
    title: "AI-POWERED SEO AUTOMATION PLATFORM",
    domain: "Computer Science & Engineering",
    institution: "Shri Shankaracharya Technical Campus, Bhilai, Chhattisgarh, India",
    state: "Chhattisgarh",
    city: "Durg",
    department: "Department of Computer Science and Engineering (AI & ML)",
    submittedOn: "December 7, 2026",
    publishedOn: "12th December 2026",
    authors: [
      {
        name: "Rajeev Kumar Yadav",
        email: "rajeevkumaryadavrs873@gmail.com",
        role: "Corresponding",
        details: "Roll No.: 301410923081 | Enrollment No.: CD7666",
      },
      {
        name: "Sagar Sahu",
        email: "sagarsahu29665@gmail.com",
        role: "Co-Author",
        details: "Roll No.: 301410923087 | Enrollment No.: CD7693",
      },
      {
        name: "Vashu Kumar Nishad",
        email: "vashukumar88727@gmail.com",
        role: "Co-Author",
        details: "Roll No.: 301410923120 | Enrollment No.: CD7667",
      },
      {
        name: "Suraj Dewangan",
        email: "surajdewangan704@gmail.com",
        role: "Co-Author",
        details: "Roll No.: 301410923106 | Enrollment No.: CD7681",
      },
    ],
    abstract:
      "Search engine optimization (SEO) involves technical inspection, content planning, performance measurement and reporting. This paper presents Aurify, a web-based SEO automation platform implemented using PHP, MySQL, HTML, CSS and JavaScript. The application combines rule-based website auditing, Google PageSpeed Insights requests, AI-assisted keyword, metadata and blog generation, structured data generation, canonical checking, image processing and competitor analysis. A static review of the supplied source archive identifies the implemented workflows, scoring rules, persistence mechanisms and integration boundaries. Although several controllers retain Gemini-related names, their content-generation requests use OpenAI. Competitor analysis combines language-model suggestions with simulated and fallback data, which cannot be treated as verified market measurements. The contribution is an integrated decision-support architecture rather than a new trained AI model. No live benchmark or ranking improvement is claimed. A reproducible evaluation plan is proposed to assess correctness, performance and usefulness.",
    keywords: [
      "SEO automation",
      "artificial intelligence",
      "technical SEO",
      "website audit",
      "PHP",
      "MySQL",
      "content generation",
      "PageSpeed Insights",
    ],
    pdfUrl: "https://drive.google.com/open?id=1mo3qAlyZn9WCH5R4rE5jvR7nKhi1_FiE",
  },
  {
    id: "GSA-2026-006",
    title:
      "AI Code Review Assistant: A Hybrid Static-Analysis and LLM Framework for Explainable, Mentor-Style Java and C++ Code Review",
    domain: "Computer Science & Engineering",
    institution:
      "Shri Shankaracharya Technical Campus (affiliated to CSV Technical University), Bhilai, Chhattisgarh, India",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Prof. Tinam Agrawal (Project Guide)",
    department: "Department of Computer Science and Engineering",
    submittedOn: "December 9, 2026",
    publishedOn: "12th December 2026",
    authors: [
      {
        name: "Shriyanshi Sinha",
        email: "shriyanshisinha@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Seema Sahu",
        email: "seema.sahu00001@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Kavita Kumari",
        email: "kavitakr2130@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Piyusha Sahu",
        email: "piyusha6267@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Prof. Tinam Agrawal",
        role: "Guide / Faculty",
        details: "Project Guide",
      },
    ],
    abstract:
      "Manual code review is slow and inconsistent, while LLM-only reviewers can be unverifiable, can hallucinate, and are exposed to prompt injection. This paper presents AI Code Review Assistant, a web platform that combines deterministic static analysis (a JavaParser AST analyzer for Java; compiler-assisted syntax verification and heuristic checks for C++17), runtime execution validation and a large language model (LLM) review layer. A Spring Boot backend routes each request by language, runs the analyzers and a compile-and-run execution engine with time limits and hidden test cases, and calls a Gemini-based adapter that returns schema-validated JSON, fails over from a primary to a backup API key, and finally falls back to a deterministic adapter. Deterministic findings are treated as ground truth: AI output may enrich them but can never delete or override them. Syntax is reported as a tri-state verdict (VALID, INVALID, UNAVAILABLE) so that code that could not be verified is never reported as invalid. Each review yields line-level findings, a transparent multi-dimensional score with a documented weighted aggregate, edge-case test suggestions and progressive mentor-style hints. We describe the architecture and algorithms, evaluate behaviour with an automated JUnit scenario suite and two worked scoring examples, and discuss limitations, including heuristic rules and the need for sandboxed execution.",
    keywords: [
      "automated code review",
      "static analysis",
      "large language models",
      "JavaParser",
      "C++",
      "software quality",
      "explainable feedback",
      "programming education",
    ],
    pdfUrl: "https://drive.google.com/open?id=1yrQWRV9CHZJkz6KCD00zqwys1Q8rFQvO",
  },
  {
    id: "GSA-2026-007",
    title: "AI Smart Attendance System Using Face Recognition",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai, Chhattisgarh, India",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Prof. Snehal Goverdhan",
    department: "Department of Computer Science and Engineering",
    submittedOn: "December 11, 2026",
    publishedOn: "12th December 2026",
    authors: [
      {
        name: "Arth Chouhan",
        email: "arthchouhan1@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Ankit Sharma",
        email: "ankitanurag2324@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Amol Verma",
        email: "amolverma03@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Gaurav Tiwari",
        email: "gauravtiwari.18gt@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Prof. Snehal Goverdhan",
        role: "Guide / Faculty",
        details: "Project Guide",
      },
    ],
    abstract:
      "Traditional attendance tracking methods—such as manual roll calls, paper registers, and RFID swipe cards—are time-consuming, error-prone, and vulnerable to proxy attendance. While standard face recognition automates identity verification, static recognition alone cannot distinguish a live human from a printed photograph or smartphone screen replay. This paper presents an AI Smart Attendance System functioning as a Biometric Access Gateway and Anti-Spoof Shield built in Python. The system captures live camera frames using OpenCV, enforces EXIF orientation correction and Laplacian blur filtering, and computes 128-dimensional facial embeddings via dlib and the face_recognition library. To defend against presentation attacks, an active Eye Aspect Ratio (EAR) blink challenge verifies real-time user presence before logging attendance. Verified records, bcrypt-hashed credentials, threat logs, and spoof evidence screenshots are stored in a structured MySQL (InnoDB) database via PyMySQL, paired with a Tkinter/TTK kiosk interface and hands-free voice assistance using SpeechRecognition and pyttsx3.",
    keywords: [
      "Smart Attendance System",
      "Facial Recognition",
      "dlib",
      "128-D Face Embedding",
      "Active Liveness Detection",
      "Eye Aspect Ratio (EAR)",
      "Anti-Spoofing",
      "MySQL",
      "bcrypt",
      "Voice Assistance",
    ],
    pdfUrl: "https://drive.google.com/open?id=11IrHhU_J1nmrbVhzqNvL8ymw8BgWe2Z-",
  },
  {
    id: "GSA-2026-008",
    title: "An AI-Powered Code Generator Platform for Beginner-Friendly Programming",
    domain: "Computer Science & Engineering",
    institution: "Shri Shankaracharya Technical Campus, Bhilai, Chhattisgarh, India",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Prof. Abhishek Kumar Dewangan",
    department: "Department of Computer Science and Engineering",
    submittedOn: "December 11, 2026",
    publishedOn: "12th December 2026",
    authors: [
      {
        name: "Ch Abhishek",
        email: "ch.abhishek897@gmail.com",
        role: "Corresponding",
        details: "Roll No.: 301402224304",
      },
      {
        name: "Umang Rathod",
        email: "umangr439@gmail.com",
        role: "Co-Author",
        details: "Roll No.: 301402223252",
      },
      {
        name: "Sonal Yadav",
        email: "crudecranks@gmail.com",
        role: "Co-Author",
        details: "Roll No.: 301402224312",
      },
      {
        name: "Ronit Deshmukh",
        email: "ronitdeshmukh25@gmail.com",
        role: "Co-Author",
        details: "Roll No.: 301402223187",
      },
      {
        name: "Prof. Abhishek Kumar Dewangan",
        role: "Guide / Faculty",
        details: "Project Guide",
      },
    ],
    abstract:
      "Beginner programmers often understand a problem in everyday language but find it difficult to convert the problem into syntactically correct and logically sound source code. They may need to consult multiple tutorials, compare language-specific examples, and use a separate compiler before they can verify a solution. This paper presents PromptForge AI, a web-based AI code-generation platform intended to assist learners with introductory programming tasks. The system supports four selectable programming languages: C, C++, Python, and Java. A React and Vite client collects the user's problem description and language selection, while a Node.js and Express backend communicates with the Groq application programming interface (API). The intended response is organized into source code, a plain-language explanation, and illustrative test cases. A Programiz online-compiler link is provided to support external execution and manual verification. This paper describes the system requirements, architecture, request workflow, implementation approach, and a test methodology for evaluating language adherence, executable correctness, explanation quality, response latency, and usability. Since no controlled benchmark results were provided, the paper does not claim measured accuracy improvements or learning gains.",
    keywords: [
      "Artificial Intelligence",
      "Automatic Code Generation",
      "Large Language Models",
      "Programming Education",
      "Natural Language Processing",
      "Software Engineering",
      "PromptForge AI",
    ],
    pdfUrl: "https://drive.google.com/open?id=1FbjZ_2JjCpPIOlUt9ydpwITSypTFUKNX",
  },
  {
    id: "GSA-2026-009",
    title: "AI-Based Network Traffic Analysis and Anomaly Detection System",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai, Chhattisgarh, India",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Prof. Prageet Bajpayee",
    department: "Department of Computer Science and Engineering",
    submittedOn: "December 11, 2026",
    publishedOn: "12th December 2026",
    authors: [
      {
        name: "Saket Raj Tiwari",
        email: "saketrajtiwari2003@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Upendra Kumar Yadav",
        email: "upendra.yadav.sstc@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Chhatrapati Sahu",
        email: "chhatrapatisahu09@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Rahul Kumar Verma",
        email: "rahulverma05519@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Prof. Prageet Bajpayee",
        role: "Guide / Faculty",
        details: "Project Guide",
      },
    ],
    abstract:
      "Every second, millions of data packets move across college, office, and home networks. Because over 90% of today's internet traffic is encrypted (locked using HTTPS/TLS for user privacy), traditional security tools can no longer open packets to read inside them and find viruses or hackers. Furthermore, modern cyberattackers constantly change network ports and launch brand-new attacks that bypass standard firewalls. This research paper presents a simple, fast, and smart AI-Based Network Traffic Analysis and Anomaly Detection System built with Python. Instead of reading private messages, our system studies network behavior—such as packet speed, file sizes, and time gaps between packets. It combines two AI models: (1) a fast LightGBM classifier to spot known attacks like DDoS and Port Scans, and (2) an Autoencoder neural network that learns normal internet habits to catch unknown zero-day attacks. Tested on the CIC-IDS2017 dataset, our system achieves 99.5% accuracy in under 0.62 milliseconds per connection.",
    keywords: [
      "Network Traffic Analysis",
      "Anomaly Detection",
      "Artificial Intelligence",
      "Machine Learning",
      "LightGBM",
      "Autoencoder",
      "Python",
      "Cyber Security",
    ],
    pdfUrl: "https://drive.google.com/open?id=1TTg4dLiQLRaSj2mT6ufJgoE21Aplvfbe",
  },
  {
    id: "GSA-2026-010",
    title: "DESIGN AND DEVELOPMENT OF AN AI-POWERED NATURAL LANGUAGE TO CODE GENERATION SYSTEM",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus (SSTC), Bhilai, Chhattisgarh, India",
    state: "Chhattisgarh",
    city: "Bhilai",
    guide: "Rajshree Lanjewar (Faculty, Computer Science and Engineering)",
    department: "Department of Computer Science and Engineering",
    submittedOn: "December 11, 2026",
    publishedOn: "12th December 2026",
    authors: [
      {
        name: "Vanshika Singh Sengar",
        email: "vanshikasinghsengar3@gmail.com",
        role: "Corresponding",
        details: "Student, Computer Science and Engineering",
      },
      {
        name: "Ankit Dewangan",
        email: "fakeidtimepass123@gmail.com",
        role: "Co-Author",
        details: "Student, Computer Science and Engineering",
      },
      {
        name: "Chanchal Bajaj",
        email: "chanchalbajaj59@gmail.com",
        role: "Co-Author",
        details: "Student, Computer Science and Engineering",
      },
      {
        name: "Sumitra Kumari",
        email: "sumitrakr29@gmail.com",
        role: "Co-Author",
        details: "Student, Computer Science and Engineering",
      },
      {
        name: "Rajshree Lanjewar",
        role: "Guide / Faculty",
        details: "Faculty, Computer Science and Engineering",
      },
    ],
    abstract:
      "Software development requires a programmer to interpret a requirement, translate it into a sequence of logical steps, express those steps using a programming language, and verify the resulting program. This process can be challenging for beginners and time-consuming for developers performing routine implementation tasks. Recent generative artificial intelligence systems make it possible to request candidate source code using natural-language instructions. This paper presents the design, development, and preliminary evaluation of an AI-powered Natural Language to Code Generation System. The application provides a user-facing workflow in which a user enters a programming requirement in ordinary language, submits it through the application, and receives AI-generated source code for review. The project is motivated by Idrisov and Schlippe (2024), who evaluated AI-generated programs for correctness, efficiency, and maintainability and identified further investigation of complete software solutions and integration into software-development workflows as future directions. The present project addresses an application-level aspect of that direction by implementing a practical interface for requesting generated code. A preliminary evaluation used 10 test cases. Nine requests produced a successful response (90%). Of the nine generated program responses, seven were assessed as correct and two as incorrect, giving an observed correctness rate of 77.8% among generated responses. The reported average response-time measure was approximately 10–40 seconds, and two syntax errors were observed. These results indicate that the prototype can provide a useful code-generation workflow, while also demonstrating that generated output requires review and testing. Because the evaluation contains only 10 test cases, the findings are preliminary and should not be generalized to all programming tasks or AI models.",
    keywords: [
      "Artificial Intelligence",
      "Generative AI",
      "Natural Language Processing",
      "Large Language Models",
      "Code Generation",
      "Software Development",
      "Program Correctness",
    ],
    pdfUrl: "https://drive.google.com/open?id=10PtIJTzi7Vv2ROEPxNN0M7WNs8-odWJH",
  },
  {
    id: "GSA-2026-011",
    title:
      "Paisa Saathi: A Rules-First Reconciliation and Anomaly-Flagging Framework for Small-Merchant UPI Records",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 12, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Srijan Sahu",
        email: "srijansahu04@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Ayush Pathak",
        email: "ayushpathak4650@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Shibi Bijo",
        email: "shibijo09085@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Vithala Venkata Sai Hari Sphurti",
        email: "vithalavenkatasaiharisphurti@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Small merchants across India increasingly rely on Unified Payments Interface (UPI) transactions for daily commerce, yet manual ledger matching against bank statements and payment app logs often leads to missed settlements, duplicate entries, and undetected discrepancies. This paper presents Paisa Saathi, a rules-first reconciliation and anomaly-flagging framework tailored for small-merchant UPI transaction records. By combining deterministic matching rules—across transaction timestamps, UTR identifiers, amounts, and merchant references—with interpretable anomaly detection for irregular voids, split payments, and settlement delays, the framework provides transparent, audit-ready financial reconciliation without requiring complex enterprise accounting infrastructure.",
    keywords: [
      "UPI Reconciliation",
      "Anomaly Detection",
      "Rules-First Framework",
      "FinTech",
      "Small-Merchant Analytics",
      "Transaction Auditing",
    ],
    pdfUrl: "https://drive.google.com/open?id=1GkJfj4aM522-J5YhxQz4YEshcfgdVHKO",
  },
  {
    id: "GSA-2026-012",
    title:
      "PRAHARI: An Integrated Machine-Learning and NLP Framework for Flood-Risk Assessment and Citizen Emergency-Report Triage",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bilaspur",
    submittedOn: "December 12, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Archit Gadkari",
        email: "architgadkari04@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Akshat Kumar Dixit",
        email: "akshatkumardixit1683@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Apan Verma",
        email: "arpan25622@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Samriddhi Pandey",
        email: "psamriddhi355@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Timely disaster preparedness and emergency response during flood events require both proactive risk estimation and rapid prioritization of incoming citizen distress reports. This paper introduces PRAHARI, an integrated machine learning and Natural Language Processing (NLP) framework designed for flood-risk assessment and automated citizen emergency-report triage. The predictive module evaluates hydrological, meteorological, and terrain indicators to estimate regional flood risk, while the NLP triage pipeline classifies, deduplicates, and prioritizes unstructured citizen reports by urgency, location, and resource need to assist emergency response teams in coordinating faster, data-informed relief operations.",
    keywords: [
      "Flood-Risk Assessment",
      "Emergency-Report Triage",
      "Machine Learning",
      "Natural Language Processing",
      "Disaster Management",
      "PRAHARI",
    ],
    pdfUrl: "https://drive.google.com/open?id=1770ndn7fgOidBZs453W6Sge8qjVuViNC",
  },
  {
    id: "GSA-2026-013",
    title: "InterviewIQ",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus (SSTC), Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 12, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Abhigya Donkada",
        email: "abhigyadonkada74@gmail.com",
        role: "Corresponding",
      },
    ],
    abstract:
      "Preparing for technical and behavioral job interviews requires structured practice, realistic questioning, and actionable feedback—resources that are often inaccessible or expensive for students and early-career candidates. This paper presents InterviewIQ, an AI-driven interview preparation and evaluation platform that conducts adaptive mock interviews tailored to a candidate's target role, resume, and technical domain. Leveraging large language models and structured rubric evaluation, the system analyzes candidate responses for technical accuracy, clarity, and problem-solving depth, delivering targeted improvement insights and readiness tracking to help learners build confidence for real-world hiring assessments.",
    keywords: [
      "AI Mock Interviews",
      "Interview Preparation",
      "Artificial Intelligence",
      "NLP",
      "Candidate Evaluation",
      "Career Readiness",
    ],
    pdfUrl: "https://drive.google.com/open?id=1PhMcA8S_NNuDRVdVlgA3Qt0mM0-tdQfl",
  },
  {
    id: "GSA-2026-014",
    title:
      "Kasauti : A LangGraph Based Multi Agent Framework for Specification Driven Code Generation and Independent Verification",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Durg",
    submittedOn: "December 12, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Parth Sarthi Dalai",
        email: "parthdalai30@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Owaise Ahmed",
        email: "owaiseahmed42@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Single-pass LLM code generators frequently produce implementations that drift from formal requirements or miss edge cases when the same model both writes and evaluates its own output. This paper introduces Kasauti, a LangGraph-based multi-agent framework for specification-driven code generation and independent verification. By orchestrating dedicated agents for specification parsing, modular code synthesis, adversarial test generation, and isolated verification, Kasauti enforces explicit separation between generation and evaluation. Iterative feedback loops route verified failures back to synthesis until acceptance criteria are satisfied, improving reliability, requirement traceability, and trustworthiness in automated software engineering.",
    keywords: [
      "LangGraph",
      "Multi-Agent Systems",
      "Code Generation",
      "Independent Verification",
      "Specification-Driven Development",
      "Large Language Models",
    ],
    pdfUrl: "https://drive.google.com/open?id=1NUizNnQS_iBUhSCLJYLYQAkcDP2m8CB6",
  },
  {
    id: "GSA-2026-015",
    title: "AI Stock Market Prediction",
    domain: "Computer Science & Engineering",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 12, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Yaman Kumar Yadav",
        email: "yk7119293@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Nitesh Yadav",
        email: "niteshyadav792004@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Vivek Vishwakarma",
        email: "vivekvishwakarma2254@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Tushar Mahilane",
        email: "yk7119293@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Financial markets exhibit high volatility, non-linearity, and sensitivity to historical price trends and technical indicators, making accurate forecasting a challenging analytical task. This paper presents an AI Stock Market Prediction system that applies machine learning and time-series forecasting models to analyze historical equity prices, moving averages, volume dynamics, and momentum indicators. Through structured data preprocessing, feature engineering, and interactive trend visualization, the platform provides decision-support insights into short- and medium-term market movements while highlighting the inherent uncertainty and risk factors of financial forecasting.",
    keywords: [
      "Stock Market Prediction",
      "Time-Series Forecasting",
      "Machine Learning",
      "Financial Analytics",
      "Technical Indicators",
      "Predictive Modeling",
    ],
    pdfUrl: "https://drive.google.com/open?id=1E5Fc-bUW6xzk6g0i3405bu-oQG2xp8K8",
  },
  {
    id: "GSA-2026-016",
    title: "AI-BASED FOOD DEMAND FORECASTING FOR FOOD-WASTE REDUCTION",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 12, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Manas Agrawal",
        email: "manasagrawal043@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Ayush Kumar",
        email: "ayushtandon314@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Priyanshu Ranjan",
        email: "Pr661306@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Prateek Kumar Saurav",
        email: "pratikkrsaurav199@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Inaccurate demand estimation across cafeterias, restaurants, and institutional food-service operations contributes significantly to perishable inventory spoilage and avoidable food waste. This paper proposes an AI-Based Food Demand Forecasting system designed to predict meal and ingredient demand using historical consumption records, day-of-week patterns, seasonal trends, and event schedules. By equipping kitchen and procurement managers with granular demand forecasts and inventory alerts, the framework supports smarter batch preparation, reduces overproduction, lowers operational costs, and promotes sustainable food-resource management.",
    keywords: [
      "Food Demand Forecasting",
      "Food-Waste Reduction",
      "Machine Learning",
      "Time-Series Analytics",
      "Sustainable Operations",
      "Inventory Optimization",
    ],
    pdfUrl: "https://drive.google.com/open?id=1nQFTlZWOOnIbeH1vmKZRfurh8oUXgwWF",
  },
  {
    id: "GSA-2026-017",
    title: "CyberSentinel",
    domain: "Cybersecurity",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 13, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Harshita Rathore",
        email: "harshitta2226@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Pranil Kumar Walwandre",
        email: "pranil1234kumar@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Modern organizations and individual users face an expanding landscape of cyber threats—including phishing campaigns, malicious URLs, suspicious system activity, and unauthorized access attempts—that demand continuous monitoring and rapid triage. This paper introduces CyberSentinel, an intelligent cybersecurity monitoring and threat-detection platform built to identify and alert on anomalous security events in real time. By combining automated threat signature checks, behavioral indicators, and centralized incident visibility, CyberSentinel strengthens defensive posture and helps operators detect, analyze, and respond to security risks proactively.",
    keywords: [
      "Cybersecurity",
      "Threat Detection",
      "Security Monitoring",
      "Incident Triage",
      "CyberSentinel",
      "Network Defense",
    ],
    pdfUrl: "https://drive.google.com/open?id=15e1FsedeJJNlBjBKsgeZzfAFbGuOXGDR",
  },
  {
    id: "GSA-2026-018",
    title: "Design and Development of an Autonomous Obstacle Avoidance Robot",
    domain: "Robotics & Automation",
    institution: "Shri Shankaracharya Technical Campus (SSTC), Bhilai",
    state: "Chhattisgarh",
    city: "Durg",
    submittedOn: "December 13, 2026",
    publishedOn: "13th December 2026",
    authors: [
      {
        name: "Akshay Rajpurohit",
        email: "27akshay24@gmail.com",
        role: "Corresponding",
      },
    ],
    abstract:
      "Autonomous mobile navigation in dynamic indoor and outdoor environments requires reliable real-time sensing, collision avoidance, and responsive motor control without continuous human intervention. This paper presents the design and development of an Autonomous Obstacle Avoidance Robot integrating embedded microcontroller logic, distance-sensing hardware, and real-time path-correction algorithms. When obstacles are detected within predefined safety thresholds, the control unit dynamically evaluates surrounding clearances and steers the differential-drive chassis along collision-free trajectories, demonstrating a compact, cost-effective robotic platform suitable for educational, warehousing, and automated inspection tasks.",
    keywords: [
      "Autonomous Robot",
      "Obstacle Avoidance",
      "Robotics & Automation",
      "Embedded Systems",
      "Sensor Fusion",
      "Navigation Control",
    ],
    pdfUrl: "https://drive.google.com/open?id=1pAvloEFVOPfs6KudZG37dV_j0jRNTTbZ",
  },
  {
    id: "GSA-2026-019",
    title: "AutoEIT: AI-Powered Automated Scoring of Spanish Elicited Imitation Task Responses",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 14, 2026",
    publishedOn: "15th December 2026",
    authors: [
      {
        name: "Ayush Panda",
        email: "ayushpanda016@gmail.com",
        role: "Corresponding",
      },
    ],
    abstract:
      "Elicited Imitation Tasks (EIT) are widely used in second-language acquisition research and proficiency assessment to measure learners' implicit grammatical and phonological competence, yet manual rubric scoring of spoken responses is slow and subject to inter-rater variability. This paper presents AutoEIT, an AI-powered automated scoring system for Spanish Elicited Imitation Task responses. Combining automatic speech recognition, normalized lexical and syntactic alignment, and transformer-based semantic evaluation, AutoEIT transcribes learner utterances and assigns rubric-consistent proficiency scores with transparent error breakdowns, enabling scalable, objective, and reproducible language assessment.",
    keywords: [
      "AutoEIT",
      "Automated Scoring",
      "Spanish Elicited Imitation",
      "Speech Recognition",
      "Natural Language Processing",
      "Language Assessment",
    ],
    pdfUrl: "https://drive.google.com/open?id=1ayLAJZZ_88h-uaR9TGVoZwms8PrvihVC",
  },
  {
    id: "GSA-2026-020",
    title: "Phishing Detection: A Multi-Module Cybersecurity Threat Analysis and Detection System",
    domain: "Cybersecurity",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 14, 2026",
    publishedOn: "15th December 2026",
    authors: [
      {
        name: "Swarna Verma",
        email: "swarnaverma1805@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Jatin Naidu",
        email: "jatinnaidu187@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Ujjwal Upadhyay",
        email: "ujjwalupadhyay045@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Ankita Bedarkar",
        email: "ankita.bedarkar10@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Phishing remains one of the most pervasive social-engineering attack vectors targeting individuals and organizations through deceptive URLs, spoofed web pages, and fraudulent email payloads. Single-signal filters often fail against newly registered domains, obfuscated links, and dynamic impersonation tactics. This paper presents a multi-module cybersecurity threat analysis and phishing detection system that evaluates suspicious URLs, domain and SSL metadata, lexical patterns, and page-content indicators in a unified pipeline. By combining rule-based heuristics with machine learning classification and interpretable risk scoring, the platform enables rapid identification and triage of phishing threats before users compromise sensitive credentials.",
    keywords: [
      "Phishing Detection",
      "Cybersecurity",
      "Threat Analysis",
      "URL Classification",
      "Machine Learning",
      "Social Engineering Defense",
    ],
    pdfUrl: "https://drive.google.com/open?id=1D-Je3mAiX0kmGWtDGel2QlA1YLeCgES_",
  },
  {
    id: "GSA-2026-021",
    title: "Banking Analytics Dashboard",
    domain: "Computer Science & Engineering",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 14, 2026",
    publishedOn: "15th December 2026",
    authors: [
      {
        name: "Ashmit Choudhary",
        email: "ashmitchoudhary85@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Khadaha Vishal Suresh",
        email: "vishalsuresh@sspubhilai.com",
        role: "Co-Author",
      },
      {
        name: "Kunal Singh",
        email: "thakurkunal781@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Mohammed Ayaan Khan",
        email: "mayaankhan@sspubhilai.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Modern banking and financial institutions generate vast volumes of transactional, credit, customer, and branch-performance data across disconnected reporting systems, making timely operational oversight difficult. This paper presents a Banking Analytics Dashboard designed to consolidate key financial metrics—including deposit and loan trends, customer segmentation, delinquency risk indicators, transaction volumes, and branch KPIs—into an interactive visual workspace. Through structured data aggregation, dynamic filtering, and clear visual reporting, the platform empowers financial analysts and decision-makers to monitor portfolio health, uncover behavioral trends, and support data-driven banking operations.",
    keywords: [
      "Banking Analytics",
      "Interactive Dashboard",
      "Financial Data Visualization",
      "Risk & KPI Monitoring",
      "Business Intelligence",
      "Decision Support",
    ],
    pdfUrl: "https://drive.google.com/open?id=1iLTpVF3oTvof3XjrgM2dLtHQm0GsYR9Z",
  },
  {
    id: "GSA-2026-022",
    title:
      "IoT-Based Industrial Monitoring System Using an Arduino-Controlled Camera Turret with YOLO-Based Object Detection",
    domain: "Internet of Things (IoT)",
    institution: "Shri Shankaracharya Technical Campus (SSTC), Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 15, 2026",
    publishedOn: "16th December 2026",
    authors: [
      {
        name: "Divyansh Mishra",
        email: "techpython2962@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Mohammad Shahid Alam",
        email: "sk7066954@gmail.com",
        role: "Co-Author",
      },
      {
        name: "S Siva Rama Krishna",
        email: "sivarama0309@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Satvik Chandraker",
        email: "shinobisatvik@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Industrial facilities require continuous visual surveillance and automated hazard awareness across expansive shop-floor zones where fixed cameras leave coverage blind spots. This paper presents an IoT-based industrial monitoring system integrating a pan-tilt Arduino-controlled camera turret with real-time YOLO-based object detection. Live video frames captured by the actuated turret are processed by a lightweight YOLO computer vision pipeline to detect personnel, machinery, safety gear, and unauthorized intrusions, while dynamically steering the camera to track targets and stream alerts over an IoT telemetry interface for proactive industrial safety management.",
    keywords: [
      "Internet of Things",
      "Industrial Monitoring",
      "Arduino Camera Turret",
      "YOLO Object Detection",
      "Computer Vision",
      "Smart Surveillance",
    ],
    pdfUrl: "https://drive.google.com/open?id=1ReZk536-sUruwfzWrobTC5-1jiqfKuvt",
  },
  {
    id: "GSA-2026-023",
    title:
      "DeepGuard AI: A Hybrid Multimodal Framework for Robust and Explainable Audio-Visual Deepfake Detection",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Junwani, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 15, 2026",
    publishedOn: "16th December 2026",
    authors: [
      {
        name: "Pranaw Lal",
        email: "pranawlal22@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Aradhya Verma",
        email: "aradhyaverma@sspubhilai.com",
        role: "Co-Author",
      },
      {
        name: "Raj Choudhary",
        email: "rajchoudhary43159@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Rapid advances in generative audio and video synthesis have made manipulated media increasingly convincing, posing serious risks to digital trust, media integrity, and identity security. Single-modality detectors often degrade under compression artifacts or cross-modal forgery where either voice or facial movement is altered independently. This paper introduces DeepGuard AI, a hybrid multimodal framework for robust and explainable audio-visual deepfake detection. By extracting complementary spatial-temporal facial cues alongside spectral and prosodic audio representations, fusing cross-modal consistency features, and surfacing visual and acoustic attribution explanations, DeepGuard AI delivers reliable forgery detection with transparent forensic evidence.",
    keywords: [
      "Deepfake Detection",
      "Multimodal AI",
      "Explainable AI",
      "Audio-Visual Forensics",
      "Deep Learning",
      "DeepGuard AI",
    ],
    pdfUrl: "https://drive.google.com/open?id=1YEfghNzsBFA3aK4V_JYzQnWdJpU2Mgww",
  },
  {
    id: "GSA-2026-024",
    title:
      "CTI-Dash: A Unified Multi-Source Desktop Platform for Automated Triage of Indicators of Compromise",
    domain: "Cybersecurity",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 15, 2026",
    publishedOn: "16th December 2026",
    authors: [
      {
        name: "Harsh Kumar",
        email: "harshku2694@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Vansh Kumar Pandey",
        email: "vvanshpandey20@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Khushal Sao",
        email: "khushalsao28@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Akshat Pandey",
        email: "akshat170905@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "Security operations analysts routinely investigate suspicious IP addresses, domains, file hashes, and URLs across multiple disconnected threat-intelligence portals, slowing incident triage and increasing alert fatigue. This paper presents CTI-Dash, a unified multi-source desktop platform for automated triage of Indicators of Compromise (IoCs). CTI-Dash aggregates enrichment data across heterogeneous threat-intelligence feeds, normalizes reputation verdicts, computes composite severity scores, and presents correlated context inside an analyst-friendly desktop interface, streamlining incident investigation and accelerating response workflows.",
    keywords: [
      "Cyber Threat Intelligence",
      "Indicators of Compromise",
      "Automated Triage",
      "Security Operations",
      "CTI-Dash",
      "Cybersecurity",
    ],
    pdfUrl: "https://drive.google.com/open?id=1zsBMyfeOP-QHg3PieXWsoxAO_6kjCcI_",
  },
  {
    id: "GSA-2026-025",
    title:
      "DeepShield: A Dual-Branch Framework for Deepfake and AI-Generated Media Detection with Digital Forensic Analysis",
    domain: "Artificial Intelligence & Machine Learning",
    institution: "Shri Shankaracharya Technical Campus, Bhilai",
    state: "Chhattisgarh",
    city: "Bhilai",
    submittedOn: "December 13, 2026",
    publishedOn: "16th December 2026",
    authors: [
      {
        name: "Paayal Bhagat",
        email: "paayalbhagat16@gmail.com",
        role: "Corresponding",
      },
      {
        name: "Muskan Thakur",
        email: "thakurmuskann20@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Ashish Sharma",
        email: "ashhiiiishh@gmail.com",
        role: "Co-Author",
      },
      {
        name: "Vinay Sirmaur",
        email: "sirmaurvinay@gmail.com",
        role: "Co-Author",
      },
    ],
    abstract:
      "The proliferation of synthetic media and hyper-realistic deepfakes generated by modern generative AI models poses growing risks to digital integrity, journalism, and personal security. Single-stream classifiers often struggle to generalize across unseen manipulation generators and post-processing distortions. This paper introduces DeepShield, a dual-branch framework for deepfake and AI-generated media detection integrated with digital forensic analysis. By combining deep spatial-artifact and semantic feature extraction in one branch with frequency-domain and forensic signal inspection in the complementary branch, DeepShield improves detection robustness while generating interpretable forensic evidence to support media verification.",
    keywords: [
      "Deepfake Detection",
      "AI-Generated Media",
      "Dual-Branch Framework",
      "Digital Forensics",
      "DeepShield",
      "Media Verification",
    ],
    pdfUrl: "https://drive.google.com/open?id=1JS_wKMnnKCoVvoJvafIxjY0FYU8OC4n5",
  },
];

/* ──────────────────────── VIEW STATES ─────────────────────── */

type View = "list" | "detail" | "fullpaper";

/* ─────────────────────── HELPER COMPONENTS ────────────────── */

function Badge({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "domain" | "id";
}) {
  const cls = {
    default: "bg-secondary text-secondary-foreground border border-border",
    domain: "bg-primary/10 text-primary border border-primary/20",
    id: "bg-muted text-muted-foreground border border-border font-mono",
  }[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}
    >
      {children}
    </span>
  );
}

function AuthorTag({ author }: { author: Author }) {
  return (
    <div className="flex items-start gap-2.5 py-2.5 border-b border-border last:border-0">
      <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
        <span className="text-xs font-semibold text-foreground">{author.name.charAt(0)}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-foreground truncate">{author.name}</p>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
              author.role === "Corresponding"
                ? "bg-primary/10 text-primary border border-primary/20"
                : author.role === "Guide / Faculty"
                  ? "bg-secondary text-foreground/80 border border-border"
                  : "bg-muted text-muted-foreground"
            }`}
          >
            {author.role}
          </span>
        </div>
        {author.details && (
          <p className="text-xs text-muted-foreground/80 mt-0.5">{author.details}</p>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────── PAPER LIST CARD ──────────────────── */

function PaperCard({
  paper,
  onViewDetail,
}: {
  paper: ResearchPaper;
  onViewDetail: (paper: ResearchPaper) => void;
}) {
  const correspondingAuthor = paper.authors.find((a) => a.role === "Corresponding")!;
  const coAuthors = paper.authors.filter((a) => a.role === "Co-Author");

  return (
    <article
      className="group relative border border-border rounded-xl bg-card p-5 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_0_1px_oklch(0.99_0_0_/_8%)]"
      role="article"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-start gap-2 mb-3">
        <Badge variant="id">
          <Hash className="w-3 h-3" />
          {paper.id}
        </Badge>
        <Badge variant="domain">
          <Tag className="w-3 h-3" />
          {paper.domain}
        </Badge>
      </div>

      {/* Title — IEEE style clickable link */}
      <button
        onClick={() => onViewDetail(paper)}
        className="text-left w-full group/title"
        aria-label={`View details for ${paper.title}`}
      >
        <h2 className="text-base font-semibold text-primary group-hover/title:underline underline-offset-2 decoration-primary/50 leading-snug mb-2 transition-colors">
          {paper.title}
        </h2>
      </button>

      {/* Authors */}
      <p className="text-sm text-muted-foreground mb-1">
        <span className="text-foreground font-medium">{correspondingAuthor.name}</span>
        {coAuthors.length > 0 && (
          <span>
            {", "}
            {coAuthors.map((a) => a.name).join(", ")}
          </span>
        )}
        {paper.guide && (
          <span className="text-xs text-muted-foreground/80"> · Guide: {paper.guide}</span>
        )}
      </p>

      {/* Institution & date */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <Building2 className="w-3 h-3" />
          {paper.institution}
        </span>
        <span className="flex items-center gap-1 text-foreground/90 font-medium">
          <Calendar className="w-3 h-3 text-primary" />
          Published: {paper.publishedOn}
        </span>
      </div>

      {/* Abstract excerpt */}
      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{paper.abstract}</p>

      {/* Keywords */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {paper.keywords.slice(0, 4).map((kw) => (
          <span
            key={kw}
            className="text-xs px-2 py-0.5 rounded bg-secondary text-secondary-foreground border border-border"
          >
            {kw}
          </span>
        ))}
        {paper.keywords.length > 4 && (
          <span className="text-xs px-2 py-0.5 rounded bg-secondary text-muted-foreground border border-border">
            +{paper.keywords.length - 4} more
          </span>
        )}
      </div>

      {/* Action row */}
      <div className="flex items-center gap-3 pt-3 border-t border-border">
        <button
          onClick={() => onViewDetail(paper)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          View Details
          <ChevronRight className="w-4 h-4" />
        </button>
        <a
          href={paper.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors ml-auto"
          aria-label="Download PDF"
        >
          <Download className="w-3.5 h-3.5" />
          PDF
        </a>
      </div>
    </article>
  );
}

/* ──────────────────────── DETAIL VIEW ─────────────────────── */

function PaperDetail({
  paper,
  onBack,
  onReadMore,
}: {
  paper: ResearchPaper;
  onBack: () => void;
  onReadMore: (paper: ResearchPaper) => void;
}) {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Back */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Library
      </button>

      <div className="border border-border rounded-2xl bg-card overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />

        <div className="p-6 md:p-10">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-5">
            <Badge variant="id">
              <Hash className="w-3 h-3" />
              {paper.id}
            </Badge>
            <Badge variant="domain">
              <Tag className="w-3 h-3" />
              {paper.domain}
            </Badge>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold leading-tight text-foreground mb-6">
            {paper.title}
          </h1>

          {/* Two-column meta grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8 p-5 rounded-xl bg-secondary/40 border border-border">
            {/* Authors */}
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Authors
              </p>
              <div>
                {paper.authors.map((a) => (
                  <AuthorTag key={`${a.name}-${a.role}`} author={a} />
                ))}
              </div>
            </div>

            {/* Publication info */}
            <div className="space-y-3">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  Institution
                </p>
                <p className="text-sm text-foreground">{paper.institution}</p>
                {paper.department && (
                  <p className="text-xs text-muted-foreground mt-0.5">{paper.department}</p>
                )}
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  Location
                </p>
                <p className="text-sm text-foreground">
                  {paper.city}, {paper.state}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  Published Date
                </p>
                <p className="text-sm font-semibold text-primary">{paper.publishedOn}</p>
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Submitted
                </p>
                <p className="text-sm text-foreground">{paper.submittedOn}</p>
              </div>
            </div>
          </div>

          {/* Abstract */}
          <section className="mb-8">
            <h2 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              Abstract
            </h2>
            <p className="text-sm text-muted-foreground leading-7">{paper.abstract}</p>
          </section>

          {/* Keywords */}
          <section className="mb-8">
            <h2 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              Keywords
            </h2>
            <div className="flex flex-wrap gap-2">
              {paper.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 rounded-full text-xs bg-secondary text-secondary-foreground border border-border"
                >
                  {kw}
                </span>
              ))}
            </div>
          </section>

          {/* CTA row */}
          <div className="flex flex-wrap gap-3 pt-6 border-t border-border">
            <button
              onClick={() => onReadMore(paper)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Read Full Paper
            </button>
            <a
              href={paper.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────── FULL PAPER VIEW ─────────────────── */

function FullPaperView({ paper, onBack }: { paper: ResearchPaper; onBack: () => void }) {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Back */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Paper Details
      </button>

      {/* Paper header card */}
      <div className="border border-border rounded-2xl bg-card overflow-hidden mb-6">
        <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="id">
              <Hash className="w-3 h-3" />
              {paper.id}
            </Badge>
            <Badge variant="domain">
              <Tag className="w-3 h-3" />
              {paper.domain}
            </Badge>
          </div>
          <h1 className="text-xl md:text-2xl font-bold leading-tight text-foreground mb-4">
            {paper.title}
          </h1>

          {/* Authors line */}
          <p className="text-sm text-muted-foreground mb-1">
            <span className="font-medium text-foreground">
              {paper.authors.map((a) => a.name).join(", ")}
            </span>
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
            <Building2 className="w-3 h-3" />
            {paper.institution}
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-primary" />
            <span className="font-semibold text-foreground">Published: {paper.publishedOn}</span>
            <span className="opacity-40">•</span>
            <span>Submitted: {paper.submittedOn}</span>
          </p>
        </div>
      </div>

      {/* Embedded PDF viewer */}
      <div className="border border-border rounded-2xl bg-card overflow-hidden mb-6">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <span className="text-sm font-medium text-foreground flex items-center gap-2">
            <FileText className="w-4 h-4 text-muted-foreground" />
            Research Paper
          </span>
          <a
            href={paper.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open in Drive
          </a>
        </div>

        {/* Google Drive embed — convert open link to preview/embed */}
        <div className="relative w-full" style={{ paddingBottom: "75%" }}>
          <iframe
            src={
              paper.pdfUrl.replace(
                "https://drive.google.com/open?id=",
                "https://drive.google.com/file/d/",
              ) + "/preview"
            }
            title={`Full paper: ${paper.title}`}
            className="absolute inset-0 w-full h-full border-0"
            allow="autoplay"
            allowFullScreen
          />
        </div>
      </div>

      {/* Download button */}
      <div className="flex justify-center">
        <a
          href={paper.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Full PDF
        </a>
      </div>
    </div>
  );
}

/* ──────────────────────── MAIN PAGE ───────────────────────── */

function DigitalLibraryPage() {
  const [query, setQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("All");
  const [view, setView] = useState<View>("list");
  const [activePaper, setActivePaper] = useState<ResearchPaper | null>(null);

  const domains = useMemo(() => ["All", ...new Set(PAPERS.map((p) => p.domain))], []);

  /* Search logic: multi-term matching across ID, title, authors, roll numbers, guide, domain, keywords, abstract, dates */
  const results = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return PAPERS.filter((p) => {
      const matchesDomain = selectedDomain === "All" || p.domain === selectedDomain;
      if (!matchesDomain) return false;
      if (tokens.length === 0) return true;

      const haystack = [
        p.id,
        p.title,
        p.domain,
        p.institution,
        p.department ?? "",
        p.city,
        p.state,
        p.guide ?? "",
        p.submittedOn,
        p.publishedOn,
        p.abstract,
        ...p.keywords,
        ...p.authors.flatMap((a) => [a.name, a.email ?? "", a.details ?? ""]),
      ]
        .join(" ")
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [query, selectedDomain]);

  const handleViewDetail = (paper: ResearchPaper) => {
    setActivePaper(paper);
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReadMore = (paper: ResearchPaper) => {
    setActivePaper(paper);
    setView("fullpaper");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToList = () => {
    setView("list");
    setActivePaper(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToDetail = () => {
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid-field min-h-dvh px-5 pb-24 pt-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        {/* ── HEADER ── */}
        <div className="mb-10 border-b border-border pb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-primary/10 text-primary border border-primary/20">
              <BookOpen className="w-3.5 h-3.5" />
              Digital Library
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Research Publications
          </h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed">
            Peer-reviewed research papers published through GetSetAI Innovations. Browse, search,
            and download open-access publications in AI, Machine Learning, and emerging
            technologies.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mt-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              <strong className="text-foreground">{PAPERS.length}</strong> Papers Published
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <strong className="text-foreground">
                {PAPERS.reduce((s, p) => s + p.authors.length, 0)}
              </strong>{" "}
              Contributing Authors
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              <strong className="text-foreground">
                {
                  [
                    ...new Set(
                      PAPERS.map((p) =>
                        p.institution.split(",")[0]!.split("(")[0]!.trim().toLowerCase(),
                      ),
                    ),
                  ].length
                }
              </strong>{" "}
              {[
                ...new Set(
                  PAPERS.map((p) =>
                    p.institution.split(",")[0]!.split("(")[0]!.trim().toLowerCase(),
                  ),
                ),
              ].length === 1
                ? "Institution"
                : "Institutions"}
            </span>
          </div>
        </div>

        {/* ── SEARCH BAR & DOMAIN FILTERS ── */}
        {view === "list" && (
          <div className="mb-8 space-y-4">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by Paper ID, title, author, roll no., guide, or keyword…"
                className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-border bg-secondary text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                aria-label="Search research papers"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors text-xs"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Domain filter chips */}
            <div className="flex flex-wrap items-center gap-2">
              {domains.map((domain) => {
                const active = selectedDomain === domain;
                return (
                  <button
                    key={domain}
                    onClick={() => setSelectedDomain(domain)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary/60 text-muted-foreground border-border hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>

            {/* Search result count */}
            {(query.trim() || selectedDomain !== "All") && (
              <p className="text-sm text-muted-foreground">
                {results.length === 0 ? (
                  <span className="text-destructive">
                    No papers matched{query.trim() ? ` "${query}"` : ""}
                  </span>
                ) : (
                  <span>
                    Showing <strong className="text-foreground">{results.length}</strong> of{" "}
                    {PAPERS.length} papers
                    {query.trim() ? ` for "${query}"` : ""}
                  </span>
                )}
              </p>
            )}
          </div>
        )}

        {/* ── VIEWS ── */}
        {view === "list" && (
          <section aria-label="Research paper results">
            {results.length > 0 ? (
              <div className="grid gap-5">
                {results.map((paper) => (
                  <PaperCard key={paper.id} paper={paper} onViewDetail={handleViewDetail} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <FileText className="w-12 h-12 text-muted-foreground/40 mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No Results Found</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Try searching by a different Paper ID, author name, or keyword.
                </p>
                <button
                  onClick={() => {
                    setQuery("");
                    setSelectedDomain("All");
                  }}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        )}

        {view === "detail" && activePaper && (
          <PaperDetail paper={activePaper} onBack={handleBackToList} onReadMore={handleReadMore} />
        )}

        {view === "fullpaper" && activePaper && (
          <FullPaperView paper={activePaper} onBack={handleBackToDetail} />
        )}
      </div>
    </div>
  );
}
