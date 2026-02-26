export type Service = {
  id: string;
  title: string;
  shortDesc: string;
  deliverables?: string[];
};

export const services: Service[] = [
  {
    id: "website-design",
    title: "Website Design",
    shortDesc: "Premium, minimal UI/UX for high conversions.",
    deliverables: ["Wireframing", "UI/UX Design", "Interactive Prototypes", "Figma Delivery"],
  },
  {
    id: "website-dev",
    title: "Website Development",
    shortDesc: "Performant, accessible frontend applications.",
    deliverables: ["React / Next.js", "Tailwind CSS", "Animations", "SEO Optimization"],
  },
  {
    id: "backend-dev",
    title: "Backend Development",
    shortDesc: "Scalable APIs and robust database architectures.",
    deliverables: ["Node.js / Python", "Database Setup", "API Development", "Cloud Deployment"],
  },
  {
    id: "full-stack",
    title: "Full Stack Development",
    shortDesc: "End-to-end web applications ready for production.",
    deliverables: ["Architecture", "Frontend + Backend", "Authentication", "Deployment"],
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    shortDesc: "Cross-platform mobile apps for iOS and Android.",
    deliverables: ["React Native / Expo", "UI Implementation", "App Store Submission"],
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    shortDesc: "Intelligent workflows to save time and scale.",
    deliverables: ["Workflow Analysis", "LLM Integration", "Zapier / Custom Scripts", "Testing"],
  },
  {
    id: "chatbot-dev",
    title: "Chatbot Development",
    shortDesc: "Custom AI chatbots to engage and convert your visitors.",
    deliverables: ["Custom Training Data", "Integration (WhatsApp/Web)", "Analytics", "Ongoing Tuning"],
  },
  {
    id: "email-marketing",
    title: "Email Marketing",
    shortDesc: "Strategic campaigns that nurture and convert.",
    deliverables: ["Template Design", "Copywriting", "Automation Flows", "Analytics Review"],
  },
  {
    id: "social-media",
    title: "Social Media Strategy",
    shortDesc: "Data-driven growth for your online presence.",
    deliverables: ["Content Calendar", "Asset Creation", "Engagement Strategy", "Performance Reports"],
  }
];
