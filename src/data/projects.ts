import type { ImageMetadata } from "astro";
import kryptox01 from "../assets/projects/kryptox/scr01.png";
import kryptox02 from "../assets/projects/kryptox/scr02.png";
import kryptox03 from "../assets/projects/kryptox/scr03.png";
import kryptox04 from "../assets/projects/kryptox/scr04.png";
import kryptox05 from "../assets/projects/kryptox/scr05.png";
import cyberion01 from "../assets/projects/cyberion/pic01.png";
import cyberion02 from "../assets/projects/cyberion/pic02.png";
import cyberion03 from "../assets/projects/cyberion/pic03.png";
import cyberion04 from "../assets/projects/cyberion/pic04.png";
import cyberion05 from "../assets/projects/cyberion/pic05.png";
import cyberion06 from "../assets/projects/cyberion/pic06.png";
import cyberion07 from "../assets/projects/cyberion/pic07.png";
import cyberion08 from "../assets/projects/cyberion/pic08.png";
import cyberion09 from "../assets/projects/cyberion/pic09.png";
import cyberion10 from "../assets/projects/cyberion/pic10.png";
import streetball01 from "../assets/projects/gostreetball/pic01.png";
import streetball02 from "../assets/projects/gostreetball/pic02.png";
import streetball03 from "../assets/projects/gostreetball/pic03.png";
import streetball04 from "../assets/projects/gostreetball/pic04.png";
import streetball05 from "../assets/projects/gostreetball/pic05.png";
import mcts01 from "../assets/projects/mcts.png";
import neurogames01 from "../assets/projects/neurogames/pic01.png";
import neurogames02 from "../assets/projects/neurogames/pic02.png";
import neurogames03 from "../assets/projects/neurogames/pic03.png";
import neurogames04 from "../assets/projects/neurogames/pic04.png";
import neurogames05 from "../assets/projects/neurogames/pic05.png";
import neurogames06 from "../assets/projects/neurogames/pic06.png";
import algorizer01 from "../assets/projects/algorizer/pic01.png";
import algorizer02 from "../assets/projects/algorizer/pic02.png";
import algorizer03 from "../assets/projects/algorizer/pic03.png";
import algorizer04 from "../assets/projects/algorizer/pic04.png";

export interface Project {
  id: string;
  title: string;
  date: string;
  link: string;
  description: string;
  technologies: string[];
  images: [ImageMetadata, ...ImageMetadata[]];
}

export const projects: Project[] = [
  {
    id: "kryptox",
    title: "KryptOx",
    date: "December 2025 - January 2026",
    link: "https://github.com/lakimancic/information-security-project",
    description: "A desktop cryptography toolkit for encrypting and decrypting files, managing keys, and transferring encrypted files over TCP. Built around Rust implementations of AES-256, XTEA, A5/1, and BLAKE-256, with a Svelte interface that includes a local file explorer, progress tracking, and cancellable background jobs.",
    technologies: [
      "Rust",
      "Tauri",
      "Svelte",
    ],
    images: [kryptox01, kryptox02, kryptox03, kryptox04, kryptox05],
  },
  {
    id: "cyberionacademy",
    title: "CyberionAcademy",
    date: "July 2025 - August 2025",
    link: "https://github.com/lakimancic/cyberionacademy",
    description: "A community-driven platform where users enhance their cybersecurity skills through interactive challenges, lessons, and quizzes. Users can track their progress, compete on leaderboards, and receive personalized recommendations. The platform includes dedicated Docker instances for hands-on challenge environments and direct support communication.",
    technologies: [
      "C#",
      "ASP.NET",
      "TypeScript",
      "React",
    ],
    images: [cyberion01, cyberion02, cyberion03, cyberion04, cyberion05, cyberion06, cyberion07, cyberion08, cyberion09, cyberion10],
  },
  {
    id: "gostreetball",
    title: "GoStreetBall",
    date: "September 2025",
    link: "https://github.com/lakimancic/gostreetball",
    description: "A mobile application that connects basketball enthusiasts with local courts and players. Users can discover nearby courts, navigate to them, and organize real-life basketball games with other players in the area.",
    technologies: [
      "Kotlin",
      "Android",
      "Jetpack Compose",
      "Firebase",
    ],
    images: [streetball01, streetball02, streetball03, streetball04, streetball05],
  },
  {
    id: "ultimate-tic-tac-toe",
    title: "Ultimate Tic-Tac-Toe AI",
    date: "February 2024",
    link: "https://github.com/lakimancic/ultimate-tic-tac-toe",
    description: "A C++ implementation of TicTacToe, Connect4, and Ultimate TicTacToe, featuring an AI opponent powered by the Monte Carlo Tree Search (MCTS) algorithm. The AI simulates multiple possible game outcomes to make strategic decisions, providing a challenging and adaptive gameplay experience.",
    technologies: [
      "C++",
      "AI",
      "ML",
    ],
    images: [mcts01],
  },
  {
    id: "neuro-games",
    title: "NeuroGames",
    date: "August 2022 - September 2022",
    link: "https://github.com/lakimancic/neurogames",
    description: "A web-based platform where users can play classic games while exploring and training AI through neuro-evolution. Each game is fully interactive, allowing users to experiment with custom neural networks and genetic algorithms to evolve smarter gameplay strategies.",
    technologies: [
      "JavaScript",
      "AI",
      "ML",
    ],
    images: [neurogames01, neurogames02, neurogames03, neurogames04, neurogames05, neurogames06],
  },
  {
    id: "algorizer",
    title: "Algorizer",
    date: "December 2020",
    link: "https://github.com/lakimancic/algorizer",
    description: "A web-based algorithm visualization platform that helps users understand how searching, sorting, and pathfinding algorithms work through interactive animations. Users can customize array sizes, maze layouts, and visualization speeds to observe each algorithm's behavior step by step.",
    technologies: [
      "JavaScript",
      "Algorithms",
    ],
    images: [algorizer01, algorizer02, algorizer03, algorizer04],
  },
];
