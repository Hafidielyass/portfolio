import type { Project } from "@/types";

export const projects: Project[] = [
 
  {
    slug: "plantcareplus",
    title: "PlantCarePlus",
    description:
      "A smart farm management mobile app that monitors crops, automates irrigation, and tracks soil conditions in real time.",
    longDescription:
      "PlantCarePlus is a smart farming mobile application that puts an entire farm in the farmer's pocket. It connects to a network of soil, weather, and moisture sensors deployed across the field and streams live conditions straight to the phone. The app automates irrigation schedules based on crop type and real-time soil data, saving water while improving yield. Farmers get push alerts for frost risk, nutrient deficiency, and equipment faults, and can track growth history season by season in a clean, glanceable interface.",
    image: "/projects/plantcareplus/LoginPage.png",
    screenshots: [
      "/projects/plantcareplus/LoginPage.png",
      "/projects/plantcareplus/getting-start.png",
      "/projects/plantcareplus/Sheep.png",
    ],
    github: "https://github.com",
    live: "https://example.com",
    tags: ["Mobile", "IoT", "Smart Farm"],
    functionalities: [
      "Real-time soil, moisture, and weather monitoring",
      "Automated irrigation scheduling per crop zone",
      "Push alerts for frost risk and nutrient deficiency",
      "Season-by-season growth and yield tracking",
      "Offline-first data capture for rural connectivity",
      "Multi-farm dashboards with role-based access",
    ],
    techStack: [
      "React Native",
      "Firebase",
      "IoT Sensors",
      "Node.js",
      "MongoDB",
      "MQTT",
    ],
    role: "Mobile Engineer",
    year: "2024",
    device: "mobile",
  },
  {
    slug: "vexa",
    title: "Vexa",
    description:
      "An energy management system (EMS) for smart buildings, optimizing HVAC, lighting, and power usage through real-time analytics.",
    longDescription:
      "Vexa is an energy management system designed for smart buildings. It connects to BMS controllers, smart meters, and IoT sensors across a facility, then continuously optimizes HVAC, lighting, and plug loads against comfort targets and energy budgets. The result is a typical 20-30% reduction in energy spend with no perceived impact on occupants. Vexa's web dashboard gives facility managers live consumption maps, automated demand-response alerts, and machine-learning-driven efficiency recommendations for every floor.",
    image: "/projects/vexa/landing.png",
    screenshots: [
      "/projects/vexa/landing.png",
      "/projects/vexa/dashboard.png",
      "/projects/vexa/forecasting.png",
    ],
    github: "https://github.com",
    live: "https://example.com",
    tags: ["EMS", "IoT", "Smart Building"],
    functionalities: [
      "Real-time energy consumption monitoring per zone",
      "Automated HVAC and lighting optimization",
      "Demand-response alerts and load shedding",
      "ML-driven efficiency recommendations",
      "Floor-level live consumption maps",
      "Carbon footprint reporting and forecasting",
    ],
    techStack: [
      "Next.js",
      "Go",
      "TimescaleDB",
      "MQTT",
      "Docker",
      "Grafana",
    ],
    role: "IoT Engineer",
    year: "2025",
    device: "desktop",
  },
   {
    slug: "mobly",
    title: "Mobly",
    description:
      "An automated platform for managing job applications .",
    longDescription:
      "Mobly is an automated platform for managing job applications. It streamlines the entire hiring process, from posting positions to tracking candidate progress, all in one intuitive interface.",
    image: "/projects/moobly/login.png",
    screenshots: [
      "/projects/moobly/login.png",
      "/projects/moobly/dashboard.png",
      "/projects/moobly/jobs.png",
    ],
    github: "https://github.com",
    live: "https://example.com",
    tags: ["AI", "API", "Cloud"],
    functionalities: [
      "AI-powered resume screening and ranking",
      "Anomaly detection and automatic threat isolation",
      "Smart request routing across distributed upstream services",
      "Real-time operator dashboard with model confidence scores",
      "Global edge deployment with sub-20ms p99 latency",
      "Circuit-breaking, rate-limiting, and policy enforcement",
    ],
    techStack: [
      "Reactjs",
      "MongoDB",
      "Redis",
      "n8n",
      "Nodejs",
      "Minio",
    ],
    role: "Lead Engineer",
    year: "2025",
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
