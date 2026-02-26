import Link from "next/link";
import { whatsappUrl } from "@/lib/links";
import { cn } from "./Button";
import { ClassValue } from "clsx";

export function CTAButton({
  className,
  children = "Chat on WhatsApp",
  variant = "primary",
  size = "md",
}: {
  className?: ClassValue;
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}) {
  const variants = {
    primary: "bg-white text-black hover:bg-gray-200",
    secondary: "bg-gray-800 text-white hover:bg-gray-700",
    outline: "border border-white/20 hover:bg-white/10 text-white",
    ghost: "hover:bg-white/10 text-white",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
  };

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
