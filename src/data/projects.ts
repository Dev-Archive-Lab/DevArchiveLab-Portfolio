export type Project = {
  id: string;
  title: string;
  category: string;
  outcome: string;
  techStack: string[];
  imageUrl?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    id: "proj-ecommerce",
    title: "Modern E-Commerce Platform",
    category: "Full-Stack Development",
    outcome: "Increased mobile conversions by 40% with a seamless checkout flow.",
    techStack: ["Next.js", "Tailwind CSS", "Stripe", "PostgreSQL"],
    imageUrl: "/work/placeholder-ecommerce.jpg",
  },
  {
    id: "proj-chatbot",
    title: "AI Customer Support Bot",
    category: "AI Automation",
    outcome: "Reduced response times by 80% and resolved 60% of tier 1 tickets automatically.",
    techStack: ["Python", "OpenAI API", "LangChain", "WhatsApp API"],
    imageUrl: "/work/placeholder-chatbot.jpg",
  },
  {
    id: "proj-agency",
    title: "Graffico Studio Clone",
    category: "Website Design & Dev",
    outcome: "Created a stunning portfolio with engaging micro-interactions and animations.",
    techStack: ["React", "Framer Motion", "Tailwind CSS"],
    imageUrl: "/work/placeholder-agency.jpg",
  },
  {
    id: "proj-saas",
    title: "SaaS Dashboard Redesign",
    category: "UI/UX Design",
    outcome: "Boosted user retention by organizing complex analytics into a minimal, clean interface.",
    techStack: ["Figma", "Design Systems"],
    imageUrl: "/work/placeholder-saas.jpg",
  }
];
