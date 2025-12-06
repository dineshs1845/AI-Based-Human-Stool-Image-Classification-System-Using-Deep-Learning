import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { History, Info, Sparkles } from "lucide-react";

export function Taskbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Logo size="sm" showText={true} />
          
          <nav className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("upload-section")}
              className="transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Analyze
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("history-section")}
              className="transition-all duration-300 hover:scale-105"
            >
              <History className="h-4 w-4 mr-2" />
              History
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("reference-section")}
              className="transition-all duration-300 hover:scale-105"
            >
              <Info className="h-4 w-4 mr-2" />
              Reference
            </Button>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
              <span>AI Ready</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
