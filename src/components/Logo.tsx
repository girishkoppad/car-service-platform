import { Wrench } from "lucide-react";

export const Logo = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const sizes = {
    sm: { icon: "h-6 w-6", text: "text-xl" },
    md: { icon: "h-8 w-8", text: "text-2xl" },
    lg: { icon: "h-12 w-12", text: "text-3xl" }
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-glow-primary p-2`}>
        <Wrench className={`${sizes[size].icon} text-primary-foreground`} />
      </div>
      <span className={`${sizes[size].text} font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent`}>AutoAid</span>
    </div>
  );
};
