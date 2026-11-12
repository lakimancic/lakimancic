import type { ImageMetadata } from "astro";
import htecLogo from "../assets/htec.png";

export interface Experience {
  id: string;
  company: string;
  logo: ImageMetadata;
  role: string;
  employmentType: string;
  location: string;
  /** YYYY-MM; omit endDate for a current role. */
  startDate: string;
  endDate?: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: "htec-internship-2026",
    company: "HTEC",
    logo: htecLogo,
    role: "Software Engineering Intern",
    employmentType: "Part-time",
    location: "Niš, Serbia",
    startDate: "2026-03",
    endDate: "2026-09",
    highlights: ["Compilers & System Software Internship"],
  },
];
