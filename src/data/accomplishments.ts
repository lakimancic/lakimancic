export interface AccomplishmentResult {
  text: string;
  place?: 1 | 2 | 3;
}

export interface Accomplishment {
  title: string;
  category: "Competition" | "Academic recognition" | "Scholarship" | "Conference";
  date: string;
  start: string;
  end?: string;
  location?: string;
  results: AccomplishmentResult[];
}

// Newest first, grouped by the year in which each achievement began.
export const accomplishments: Accomplishment[] = [
  {
    title: "European Cyber Security Challenge", category: "Competition",
    date: "October 2026", start: "2026-10", location: "Bochum, Germany",
    results: [{ text: "Represented Serbia as a member of the national team." }],
  },
  {
    title: "Bratislav Milovanović Award", category: "Academic recognition",
    date: "September 2026", start: "2026-09", location: "Niš, Serbia",
    results: [{ text: "Recognized for exceptional academic achievements that promote human values in science, technology, and education." }],
  },
  {
    title: "Dositeja Scholarship", category: "Scholarship",
    date: "February–October 2026", start: "2026-02", end: "2026-10", location: "Belgrade, Serbia",
    results: [{ text: "Scholarship for top-performing students in their final year of studies." }],
  },
  {
    title: "Best Student Charter", category: "Academic recognition",
    date: "December 2025", start: "2025-12", location: "Niš, Serbia",
    results: [{ text: "Charter of recognition for the best third-year student in Computer Science and Informatics." }],
  },
  {
    title: "European Cyber Security Challenge", category: "Competition",
    date: "October 2025", start: "2025-10", location: "Warsaw, Poland",
    results: [{ text: "Represented Serbia as a member of the national team." }],
  },
  {
    title: "Serbian Cyber Security Challenge", category: "Competition",
    date: "May 2025", start: "2025-05", location: "Belgrade, Serbia",
    results: [{ text: "1st prize · Team “ime tima” · Team captain", place: 1 }],
  },
  {
    title: "Scholarship for Exceptionally Gifted Students", category: "Scholarship",
    date: "January–June 2025", start: "2025-01", end: "2025-06", location: "Belgrade, Serbia",
    results: [{ text: "Awarded by the Ministry of Education of the Republic of Serbia." }],
  },
  {
    title: "Best Student Charter", category: "Academic recognition",
    date: "November 2024", start: "2024-11", location: "Niš, Serbia",
    results: [{ text: "Charter of recognition for the best second-year student in Computer Science and Informatics." }],
  },
  {
    title: "European Cyber Security Challenge", category: "Competition",
    date: "October 2024", start: "2024-10", location: "Turin, Italy",
    results: [{ text: "Represented Serbia as a member of the national team." }],
  },
  {
    title: "Serbian Cyber Security Challenge", category: "Competition",
    date: "May 2024", start: "2024-05", location: "Belgrade, Serbia",
    results: [{ text: "3rd prize · Team 0x00 · Team captain", place: 3 }],
  },
  {
    title: "Scholarship for Exceptionally Gifted Students", category: "Scholarship",
    date: "January–June 2024", start: "2024-01", end: "2024-06", location: "Belgrade, Serbia",
    results: [{ text: "Awarded by the Ministry of Education of the Republic of Serbia." }],
  },
  {
    title: "Best Student Charter", category: "Academic recognition",
    date: "November 2023", start: "2023-11", location: "Niš, Serbia",
    results: [{ text: "Charter of recognition for the best first-year student." }],
  },
  {
    title: "European Cyber Security Challenge", category: "Competition",
    date: "October 2023", start: "2023-10", location: "Hamar, Norway",
    results: [{ text: "2nd prize among guest teams · Team Serbia", place: 2 }],
  },
  {
    title: "Elektrijada", category: "Competition",
    date: "May 2023", start: "2023-05", location: "Ohrid, North Macedonia",
    results: [
      { text: "1st prize · Mathematics 1 · Team competition", place: 1 },
      { text: "2nd prize · Algorithms & Data Structures · Team competition", place: 2 },
      { text: "3rd prize · Informatics · Team competition", place: 3 },
    ],
  },
  {
    title: "Scholarship for Exceptionally Gifted Students", category: "Scholarship",
    date: "January–June 2023", start: "2023-01", end: "2023-06", location: "Belgrade, Serbia",
    results: [{ text: "Awarded by the Ministry of Education of the Republic of Serbia." }],
  },
  {
    title: "IEEESTEC · 15th Student Projects Conference", category: "Conference",
    date: "November 2022", start: "2022-11", location: "Niš, Serbia",
    results: [{ text: "Academician Ninoslav Stojadinović Award for the best paper.", place: 1 }],
  },
  {
    title: "SICEF Hackathon #8", category: "Competition",
    date: "November 2022", start: "2022-11", location: "Niš, Serbia",
    results: [{ text: "1st prize · Team FizzBuzz", place: 1 }],
  },
  {
    title: "Serbian Olympiad in Informatics", category: "Competition",
    date: "June 2022", start: "2022-06", location: "Belgrade, Serbia",
    results: [{ text: "Participated in the national olympiad." }],
  },
  {
    title: "National Competition in Programming", category: "Competition",
    date: "May 2022", start: "2022-05", location: "Belgrade, Serbia",
    results: [{ text: "1st prize", place: 1 }],
  },
  {
    title: "National Competition in Informatics", category: "Competition",
    date: "April 2022", start: "2022-04", location: "Belgrade, Serbia",
    results: [{ text: "2nd prize · B Category", place: 2 }],
  },
  {
    title: "Scholarship for Exceptionally Gifted Students", category: "Scholarship",
    date: "January–June 2022", start: "2022-01", end: "2022-06", location: "Belgrade, Serbia",
    results: [{ text: "Awarded by the Ministry of Education of the Republic of Serbia." }],
  },
  {
    title: "IEEESTEC · 14th Student Projects Conference", category: "Conference",
    date: "November 2021", start: "2021-11", location: "Niš, Serbia",
    results: [{ text: "2nd prize · Best Practical Realization · Team project", place: 2 }],
  },
  {
    title: "DressCode Halloween Hackathon", category: "Competition",
    date: "October 2021", start: "2021-10", location: "Online",
    results: [{ text: "1st prize · Individual competition", place: 1 }],
  },
  {
    title: "Serbian Olympiad in Informatics", category: "Competition",
    date: "May 2021", start: "2021-05", location: "Belgrade, Serbia",
    results: [{ text: "Participated in the national olympiad." }],
  },
  {
    title: "National Competition in Informatics", category: "Competition",
    date: "May 2021", start: "2021-05", location: "Belgrade, Serbia",
    results: [{ text: "2nd prize · B Category", place: 2 }],
  },
  {
    title: "Europe and Me Project", category: "Competition",
    date: "February 2021", start: "2021-02", location: "Online, Serbia",
    results: [{ text: "1st prize · Team leader", place: 1 }],
  },
  {
    title: "National Competition in Informatics", category: "Competition",
    date: "July 2020", start: "2020-07", location: "Online, Serbia",
    results: [{ text: "Participated in the national competition." }],
  },
  {
    title: "National Competition in Programming", category: "Competition",
    date: "May 2019", start: "2019-05", location: "Belgrade, Serbia",
    results: [{ text: "Participated in the national competition." }],
  },
  {
    title: "National Competition in Informatics", category: "Competition",
    date: "April 2019", start: "2019-04", location: "Belgrade, Serbia",
    results: [{ text: "Participated in the national competition." }],
  },
];
