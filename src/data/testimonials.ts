export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "test1",
    quote: "Dev-Archive-Lab completely transformed our web presence. High quality code and amazing design.",
    author: "Jane Doe",
    company: "TechNova Inc.",
  },
  {
    id: "test2",
    quote: "The custom WhatsApp chatbot they built saves us hours every single day.",
    author: "John Smith",
    company: "Global Logistics",
  },
  {
    id: "test3",
    quote: "Working with them was seamless. Clear communication, fast turnarounds, and top-tier results.",
    author: "Alice Johnson",
    company: "Creative Studio",
  }
];
