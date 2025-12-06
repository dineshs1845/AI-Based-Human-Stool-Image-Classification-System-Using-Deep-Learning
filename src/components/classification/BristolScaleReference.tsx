import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BRISTOL_STOOL_SCALE } from "@/constants/bristol-scale";
import { Info } from "lucide-react";

const BRISTOL_EMOJIS = ["🔴", "🟠", "🟡", "🟢", "🟡", "🟠", "🔴"];

export function BristolScaleReference() {
  return (
    <Card className="sticky top-4">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-primary/10 p-2">
            <Info className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Bristol Stool Scale</CardTitle>
            <CardDescription className="text-xs mt-1">
              Medical classification system
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {BRISTOL_STOOL_SCALE.map((scale, index) => {
          const typeNum = Number.parseInt(scale.type.replace("Type", ""));
          let badgeVariant: "default" | "secondary" | "destructive" | "outline" = "default";
          let bgColor = "bg-muted";
          
          if (typeNum <= 2) {
            badgeVariant = "secondary";
            bgColor = "bg-warning/10 hover:bg-warning/20";
          } else if (typeNum >= 3 && typeNum <= 4) {
            badgeVariant = "default";
            bgColor = "bg-success/10 hover:bg-success/20";
          } else if (typeNum >= 5 && typeNum <= 6) {
            badgeVariant = "outline";
            bgColor = "bg-accent/10 hover:bg-accent/20";
          } else if (typeNum === 7) {
            badgeVariant = "destructive";
            bgColor = "bg-destructive/10 hover:bg-destructive/20";
          }

          return (
            <div 
              key={scale.type} 
              className={`flex gap-3 p-3 rounded-lg border ${bgColor} transition-all duration-300 hover:shadow-md group cursor-pointer`}
            >
              <div className="flex-shrink-0 flex flex-col items-center gap-1">
                <div className="text-2xl transition-transform duration-300 group-hover:scale-125">
                  {BRISTOL_EMOJIS[index]}
                </div>
                <Badge variant={badgeVariant} className="text-xs font-bold">
                  {scale.type}
                </Badge>
              </div>
              <div className="flex-1 space-y-1 min-w-0">
                <h4 className="font-semibold text-sm leading-tight">{scale.name}</h4>
                <p className="text-xs text-muted-foreground leading-snug">{scale.description}</p>
                <p className="text-xs text-foreground/70 italic leading-snug">{scale.indication}</p>
              </div>
            </div>
          );
        })}
        
        <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Note:</strong> Types 3-4 are considered normal and healthy. 
            Types 1-2 indicate constipation, while Types 5-7 suggest diarrhea or rapid transit.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
