import { Sparkles, Brain } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ size = "md", showText = true }: LogoProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16"
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl"
  };

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <div className={`${sizeClasses[size]} rounded-xl bg-gradient-to-br from-primary via-secondary to-accent p-2 shadow-lg flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent animate-pulse" />
          <Brain className="h-full w-full text-white relative z-10" strokeWidth={2.5} />
          <Sparkles className="absolute top-0 right-0 h-4 w-4 text-yellow-300 animate-pulse" />
        </div>
        <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-secondary animate-ping" />
        <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-secondary" />
      </div>
      
      {showText && (
        <div className="flex flex-col">
          <h1 className={`${textSizeClasses[size]} font-bold leading-tight`}>
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              AI Stool
            </span>
          </h1>
          <p className="text-xs text-muted-foreground font-medium -mt-1">
            Classification System
          </p>
        </div>
      )}
    </div>
  );
}
