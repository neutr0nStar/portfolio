import {
  BrainCircuit,
  Code,
  Github,
  Library,
  Linkedin,
  Twitter,
  Wrench,
} from "lucide-react";
import { Project } from "@/lib/types";
import XIcon from "./XIcon";

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/neutr0nStar", icon: Github },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sneharsh-belsare/",
    icon: Linkedin,
  },
  {
    name: "X",
    href: "https://x.com/SneharshB",
    icon: XIcon,
  },
];

export const projects: Project[] = [
  {
    title: "LLM Powered Smart Customer Support Agent",
    description:
      "An intelligent support agent that can fetch a user's recent orders, search product docs to answer tricky questions, and open a help ticket",
    image:
      "https://miro.medium.com/v2/resize:fit:1100/format:webp/1*3Frnny6m2JH3matVe278cQ.jpeg",
    imageHint: "LLM powered customer support agent",
    link: "https://medium.com/@sneharshbelsare/llm-powered-smart-customer-support-agent-rag-react-in-a-streamlit-demo-42faf2d18b27",
  },
  {
    title: "Chat with your Dataframe",
    description:
      "Introducing Chat DataFrame, an intuitive app that lets you chat with your DataFrame using natural language! This app transforms the way you interact with your data, making insights accessible to everyone",
    image:
      "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*6pGLuYdFvn8Kr1i_h_pU_Q.png",
    imageHint: "abstract search interface",
    link: "https://medium.com/@sneharshbelsare/chat-with-your-dataframe-a-conversational-ai-for-pandas-dataframes-f9233cffaf74",
  },
  {
    title: "AI Image Generator",
    description:
      "Create Anything, Instantly: An AI Image Generator that turns your ideas into stunning visuals with just a few words.",
    image:
      "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*NCkDwJKlC-BtlRoHrOOnzQ.jpeg",
    imageHint: "AI image generator",
    link: "https://sb-ai-img-gen.streamlit.app/",
  },
];

export const skills = {
  "AI / ML": {
    icon: BrainCircuit,
    items: [
      "Agentic AI",
      "RAG Systems",
      "Prompt Engineering",
      "Vector Databases",
      "LangChain",
      "LangGraph",
    ],
  },
  Languages: {
    icon: Code,
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C/C++"],
  },
  "Frameworks & Libraries": {
    icon: Library,
    items: [
      "Next.js",
      "React",
      "Node.js",
      "FastAPI",
      "Tailwind CSS",
      "Firebase",
    ],
  },
  "Tools & Platforms": {
    icon: Wrench,
    items: ["Docker", "Git & GitHub"],
  },
};
