import { useState } from "react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, History, Info, Lightbulb, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const HEALTH_TIPS = [
  {
    icon: "💧",
    title: "Stay Hydrated",
    tip: "Drink 8-10 glasses of water daily to maintain healthy digestion and prevent constipation."
  },
  {
    icon: "🥗",
    title: "Fiber-Rich Diet",
    tip: "Include fruits, vegetables, and whole grains to promote regular bowel movements."
  },
  {
    icon: "🏃",
    title: "Regular Exercise",
    tip: "Physical activity stimulates intestinal activity and improves digestive health."
  },
  {
    icon: "😌",
    title: "Manage Stress",
    tip: "Stress can affect digestion. Practice relaxation techniques like meditation or yoga."
  },
  {
    icon: "🍽️",
    title: "Eat Mindfully",
    tip: "Chew food thoroughly and eat at regular times to support healthy digestion."
  },
  {
    icon: "🚫",
    title: "Limit Processed Foods",
    tip: "Reduce intake of processed foods, which can disrupt gut health and digestion."
  },
  {
    icon: "🦠",
    title: "Probiotics",
    tip: "Include yogurt, kefir, or fermented foods to support beneficial gut bacteria."
  },
  {
    icon: "⏰",
    title: "Regular Schedule",
    tip: "Try to have bowel movements at the same time each day to establish a routine."
  }
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % HEALTH_TIPS.length);
  };

  const prevTip = () => {
    setCurrentTipIndex((prev) => (prev - 1 + HEALTH_TIPS.length) % HEALTH_TIPS.length);
  };

  const currentTip = HEALTH_TIPS[currentTipIndex];

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 xl:hidden shadow-lg"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      <aside
        className={cn(
          "fixed left-0 top-0 h-screen bg-card border-r transition-all duration-300 z-40 flex flex-col",
          collapsed ? "w-20" : "w-80",
          mobileOpen ? "translate-x-0" : "-translate-x-full xl:translate-x-0"
        )}
      >
        <div className="p-4 border-b flex items-center justify-between">
          {!collapsed && <Logo size="sm" showText={true} />}
          {collapsed && <Logo size="sm" showText={false} />}
          <Button
            variant="ghost"
            size="icon"
            className="hidden xl:flex"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start transition-all duration-300 hover:scale-105",
              collapsed && "justify-center px-2"
            )}
            onClick={() => scrollToSection("upload-section")}
          >
            <Sparkles className="h-5 w-5 text-primary" />
            {!collapsed && <span className="ml-3">Analyze</span>}
          </Button>

          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start transition-all duration-300 hover:scale-105",
              collapsed && "justify-center px-2"
            )}
            onClick={() => scrollToSection("history-section")}
          >
            <History className="h-5 w-5 text-secondary" />
            {!collapsed && <span className="ml-3">History</span>}
          </Button>

          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start transition-all duration-300 hover:scale-105",
              collapsed && "justify-center px-2"
            )}
            onClick={() => scrollToSection("reference-section")}
          >
            <Info className="h-5 w-5 text-accent" />
            {!collapsed && <span className="ml-3">Reference</span>}
          </Button>

          {!collapsed && (
            <div className="pt-6">
              <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-warning" />
                    Health Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="text-center">
                      <div className="text-4xl mb-2 animate-bounce">{currentTip.icon}</div>
                      <h4 className="font-semibold text-sm mb-2">{currentTip.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {currentTip.tip}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={prevTip}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <div className="flex gap-1">
                        {HEALTH_TIPS.map((_, index) => (
                          <div
                            key={index}
                            className={cn(
                              "h-1.5 w-1.5 rounded-full transition-all duration-300",
                              index === currentTipIndex
                                ? "bg-primary w-4"
                                : "bg-muted-foreground/30"
                            )}
                          />
                        ))}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={nextTip}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground text-center">
                      Tip {currentTipIndex + 1} of {HEALTH_TIPS.length}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </nav>

        <div className="p-4 border-t">
          <div className={cn(
            "flex items-center gap-2 text-xs text-muted-foreground",
            collapsed && "justify-center"
          )}>
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
            {!collapsed && <span>AI Ready</span>}
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 xl:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
