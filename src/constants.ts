
import { Project, Experience, SkillGroup, Education } from './types';
import { /* jo bhi types */ } from "./types";

export const PERSONAL_INFO = {
  name: "Rishabh Kumar",
  title: "Creative Android Developer",
  summary: "Android Developer with hands-on experience building ML-driven and real-time Android applications using Kotlin and Jetpack Compose. I design state-driven MVVM architectures with a focus on performance and maintainability.",
  email: "rishabhkumar620546@gmail.com",
  phone: "+91 87091 56774",
  linkedin: "linkedin.com/in/rishabhkumar9",
  github: "github.com/rishabh22126",
  location: "Tamil Nadu, India"
};

export const PROJECTS: Project[] = [
  {
    id: "apnashop",
    title: "ApnaShop",
    subtitle: "Village Shop Availability App",
    description: [
      "Location-based local commerce system for real-time item requests.",
      "Built with Kotlin, Jetpack Compose, Firebase (Auth, Firestore, FCM), and Room.",
      "Features pin-code filtering and scalable real-time broadcasting."
    ],
    tech: ["Kotlin", "Jetpack Compose", "Firebase", "Room"],
    github: "https://github.com/rishabh22126/ApnaShop",
    image: "/images/ApnaShopLogo.jpg",
  },
  {
    id: "picbeat",
    title: "PicBeat",
    subtitle: "Photo-Driven Music Recommendation",
    description: [
      "AI-powered app that suggests music based on photo-based mood analysis.",
      "Leveraged ML Kit for image analysis and centralized ViewModel architecture.",
      "Optimized media-rich UX with real-time playback and photo backgrounds."
    ],
    tech: ["Kotlin", "ML Kit", "Retrofit", "MediaPlayer"],
    github: "https://github.com/rishabh22126/PicBeat",
    image: "/images/test.jpg",
  },
  {
    id: "todo",
    title: "To-Do-List App",
    subtitle: "Task Management System",
    description: [
      "Efficient task management with persistent storage and clean UI-logic separation.",
      "Activity-based architecture with smooth performance across sessions."
    ],
    tech: ["Kotlin", "Compose", "Room", "MVVM"],
    github: "https://github.com/rishabh22126/To-Do-List",
    image: "/images/To-Do-list.jpg",
  },
  {
    id: "camerax1",
    title: "CameraX1",
    subtitle: "Advanced Camera Implementation",
    description: [
      "Native Android camera application leveraging Jetpack CameraX for high-quality image capture.",
      "Implements robust camera controls, video recording, and real-time preview analysis.",
      "Optimized for varying hardware capabilities across different Android device versions."
    ],
    tech: ["Kotlin", "CameraX", "Material 3", "MVVM"],
    github: "https://github.com/rishabh22126/CameraX1",
    image: "/images/camera.png",
  },
  {
    id: "basiccalculator",
    title: "BasicCalculator",
    subtitle: "Clean Mathematical Tool",
    description: [
      "A minimalist calculator app focusing on core mathematical operations with high precision.",
      "Built using native Android components for reliable performance and small app footprint.",
      "Features a modern, dark-themed UI designed with precise constraint layouts."
    ],
    tech: ["Kotlin", "XML", "View Binding", "Android SDK"],
    github: "https://github.com/rishabh22126/BasicCalculator",
    image: "/images/Cal.jpeg",
  },
  
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Android Developer Intern",
    company: "ALFIDO TECH",
    period: "Jul 2025 – Aug 2025",
    location: "Remote",
    details: [
      "Completed intensive 1-month internship focused on Android application development.",
      "Built 3+ mini-applications including a Task Manager and Expense Tracker.",
      "Collaborated using Git & Firebase to improve UI/UX design."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science and Engineering",
    institution: "Gnanamani College Of Technology",
    period: "2022 – 2026",
    location: "Tamil Nadu, India",
    details: [
      "Achieved a CGPA of 7.11.",
      "Specialized in Mobile Application Development and System Architecture.",
      "Focus: Data Structures, Algorithms, and DBMS."
    ]
  },
  {
    degree: "HSC (Class XII)",
    field: "Science Stream",
    institution: "Rajkiyakrit Sribhagwan +2 High School",
    period: "2020 – 2022",
    location: "Muzaffarpur, Bihar",
    details: [
      "Focused on Physics, Chemistry, and Mathematics."
    ]
  },
  {
    degree: "SSLC (Class X)",
    field: "General Secondary Education",
    institution: "Rkssb High School Sarmastpur",
    period: "2019 – 2020",
    location: "Muzaffarpur, Bihar",
    details: [
      "Completed core secondary curriculum under the state board."
    ]
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  { category: "Languages", items: ["Kotlin", "Python", "Java"] },
  { category: "Android", items: ["Jetpack Compose", "Room Database", "MVVM", "Flows", "Coroutines"] },
  { category: "Tools", items: ["Android Studio", "Git", "Firebase", "VS Code", "IntelliJ IDEA"] },
  { category: "Other", items: ["ML Kit", "UI/UX Design", "Compose Documentation"] }
];
