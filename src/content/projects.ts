import type { Project } from "@/components/ProjectCard";

export const PROJECTS: Project[] = [
  {
    title: "SIP Portal — E-Cell IIT Kanpur",
    description:
      "Summer Internship Programme portal built for E-Cell IIT Kanpur. Go backend + TypeScript/React frontend. Connects students with internship opportunities and handles application workflows end-to-end.",
    tags: ["Go", "TypeScript", "React", "PostgreSQL"],
    repoUrl: "https://github.com/depanshu357/SIP-Portal-Backend",
  },
  {
    title: "CS335 Compiler",
    description:
      "A compiler built for the CS335 (Compiler Design) course at IIT Kanpur. Implements lexing, parsing, semantic analysis, and code generation using Lex/Yacc.",
    tags: ["C/C++", "Yacc", "Lex", "Compilers"],
    repoUrl: "https://github.com/depanshu357/CS335-Compiler",
  },
  {
    title: "TrackIt — Expense Tracker",
    description:
      "Tracks personal expenses and analyzes spending patterns, including a borrowings ledger for IOUs. Built as a CS253 (Software Development & Operations) course project.",
    tags: ["JavaScript", "Web", "CS253"],
    repoUrl: "https://github.com/depanshu357/TrackIt---CS253-Project",
  },
  {
    title: "Tracxn Web Scraper",
    description:
      "Scrapes the IIT Kanpur alumni data on Tracxn and exports it to a structured Excel workbook for downstream analysis.",
    tags: ["Python", "Web Scraping", "Pandas"],
    repoUrl: "https://github.com/depanshu357/Tracxn-Web-Scrapper",
  },
  {
    title: "Scribble Board",
    description:
      "Collaborative real-time scribbling/whiteboard built for Programming Club PS2 at IIT Kanpur.",
    tags: ["JavaScript", "Canvas", "Real-time"],
    repoUrl: "https://github.com/depanshu357/Scribble-Board-PClub-PS2",
  },
];
