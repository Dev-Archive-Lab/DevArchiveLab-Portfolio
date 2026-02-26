export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  imageUrl?: string;
};

export const team: TeamMember[] = [
  {
    id: "lead-dev",
    name: "Alex Doe", // Placeholder name
    role: "Lead Full-Stack Dev",
    bio: "Passionate about building scalable web apps and leading development teams.",
    skills: ["Next.js", "Node.js", "TypeScript", "AWS"],
    imageUrl: "/team/placeholder-1.jpg",
  },
  {
    id: "ui-ux",
    name: "Sam Smith", // Placeholder name
    role: "UI/UX Designer",
    bio: "Crafting beautiful and functional interfaces that delight users.",
    skills: ["Figma", "Design Systems", "Prototyping", "User Research"],
    imageUrl: "/team/placeholder-2.jpg",
  },
  {
    id: "ai-engineer",
    name: "Jordan Lee", // Placeholder name
    role: "AI & Automation Engineer",
    bio: "Specializing in custom LLMs, chatbot development, and business workflow automation.",
    skills: ["Python", "OpenAI API", "LangChain", "Zapier"],
    imageUrl: "/team/placeholder-3.jpg",
  },
  {
    id: "growth",
    name: "Casey Taylor", // Placeholder name
    role: "Growth & Strategy",
    bio: "Helping businesses grow through data-driven digital marketing and SEO.",
    skills: ["Analytics", "SEO", "Copywriting", "Social Media"],
    imageUrl: "/team/placeholder-4.jpg",
  }
];
