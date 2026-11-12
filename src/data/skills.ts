import type { IconType } from "react-icons";
import {
  SiJavascript, SiTypescript, SiDotnet, SiPython,
  SiRust, SiKotlin, SiGit, SiGithub, SiDocker,
} from "react-icons/si";
import { FaJava, FaLinux } from "react-icons/fa6";
import { TbBrandCSharp, TbBrandCpp, TbLetterC, TbSql } from "react-icons/tb";
import {
  LuNetwork, LuCpu, LuLayers, LuWorkflow, LuBraces, LuCable, LuBug,
  LuBinary, LuFingerprint, LuKeyRound, LuGlobe, LuShieldCheck, LuFileText,
} from "react-icons/lu";

export interface Skill {
  name: string;
  icons: IconType[];
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  introduction: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming Languages",
    introduction: "From low-level memory management to web applications and automation.",
    skills: [
      {
        name: "C / C++", icons: [TbLetterC, TbBrandCpp],
        description: "Memory management, data structures, object-oriented programming, STL, templates, and network programming.",
      },
      {
        name: "JavaScript / TypeScript", icons: [SiJavascript, SiTypescript],
        description: "Frontend and backend development with vanilla JavaScript, TypeScript, and modern frameworks.",
      },
      {
        name: "C# / .NET", icons: [TbBrandCSharp, SiDotnet],
        description: "ASP.NET backends, desktop applications with WinForms, and concurrent programming in .NET.",
      },
      {
        name: "Python", icons: [SiPython],
        description: "Automation, mathematical computing, web scraping, data processing, and exploit scripting.",
      },
      {
        name: "Rust", icons: [SiRust],
        description: "Foundational knowledge developed through programming puzzles and practical challenges.",
      },
      {
        name: "SQL & Databases", icons: [TbSql],
        description: "Complex queries, joins, subqueries, aggregations, and database optimization.",
      },
      {
        name: "Java", icons: [FaJava],
        description: "Core language fundamentals, Java EE components, database access with JDBC, and testing frameworks.",
      },
      {
        name: "Kotlin", icons: [SiKotlin],
        description: "Basic Android development with Jetpack Compose and Firebase, backed by hands-on app projects.",
      },
    ],
  },
  {
    id: "foundations",
    title: "Computer Science Foundations",
    introduction: "The ideas behind how programs run, communicate, and solve problems.",
    skills: [
      {
        name: "Data Structures & Algorithms", icons: [LuNetwork],
        description: "Competitive programming, implementing data structures, and designing algorithms with performance in mind.",
      },
      {
        name: "Computer Architecture", icons: [LuCpu],
        description: "Foundations in digital electronics, VHDL, processor design, and memory hierarchy.",
      },
      {
        name: "Operating Systems", icons: [LuLayers],
        description: "CPU scheduling, memory and disk management, with some familiarity with Linux kernel internals.",
      },
      {
        name: "Parallel & Concurrent Programming", icons: [LuWorkflow],
        description: "Synchronization, threading, and SIMD/MIMD concepts, with introductory experience in CUDA, MPI, and OpenMP.",
      },
      {
        name: "Compilers & Interpreters", icons: [LuBraces],
        description: "Familiarity with lexing, parsing, semantic analysis, and debugging language implementations.",
      },
      {
        name: "Networking", icons: [LuCable],
        description: "OSI and TCP/IP models, network protocols, firewall configuration, and communication fundamentals.",
      },
    ],
  },
  {
    id: "security",
    title: "Cybersecurity",
    introduction: "Practical experience through CTFs, binary analysis, and studying software vulnerabilities.",
    skills: [
      {
        name: "Binary Exploitation", icons: [LuBug],
        description: "Strong user-space exploitation experience, with introductory exploration of Linux kernel and V8 vulnerabilities.",
      },
      {
        name: "Reverse Engineering", icons: [LuBinary],
        description: "Static and dynamic binary analysis using IDA Pro, Binary Ninja, and GDB.",
      },
      {
        name: "Digital Forensics", icons: [LuFingerprint],
        description: "Foundational experience examining memory, processes, and network packets for forensic analysis.",
      },
      {
        name: "Cryptography", icons: [LuKeyRound],
        description: "Introductory understanding of modern cryptographic systems, including symmetric and asymmetric encryption.",
      },
      {
        name: "Web Security", icons: [LuGlobe],
        description: "Theoretical understanding of common web vulnerabilities, with limited hands-on testing experience.",
      },
      {
        name: "Application Security", icons: [LuShieldCheck],
        description: "Finding, analyzing, and exploiting application vulnerabilities in CTF challenges and security competitions.",
      },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    introduction: "The environment and workflows I use to build, collaborate, and document my work.",
    skills: [
      {
        name: "Git & GitHub", icons: [SiGit, SiGithub],
        description: "Version control, collaborative workflows, pull requests, and repository management.",
      },
      {
        name: "Linux", icons: [FaLinux],
        description: "My primary operating system and development environment, with extensive command-line and Bash scripting experience.",
      },
      {
        name: "Docker", icons: [SiDocker],
        description: "Containerized development, image management, and application deployment workflows.",
      },
      {
        name: "Technical Writing", icons: [LuFileText],
        description: "Project documentation, research papers, and clear explanations of technical work and processes.",
      },
    ],
  },
];
