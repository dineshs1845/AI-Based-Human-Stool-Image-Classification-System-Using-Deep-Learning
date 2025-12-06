import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { CheckCircle2, AlertCircle, Info, Maximize2, Copy, CheckCheck } from "lucide-react";
import { getBristolTypeInfo, getBristolTypeColor } from "@/constants/bristol-scale";
import { useToast } from "@/hooks/use-toast";
import type { LLMAnalysisResponse } from "@/types/types";

interface ClassificationResultProps {
  result: LLMAnalysisResponse;
  imageUrl?: string;
}

export function ClassificationResult({ result, imageUrl }: ClassificationResultProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const bristolInfo = getBristolTypeInfo(result.bristol_type);
  const typeColor = getBristolTypeColor(result.bristol_type);
  const typeNum = Number.parseInt(result.bristol_type.replace("Type", ""));
  
  const getHealthStatus = () => {
    if (typeNum >= 3 && typeNum <= 4) {
      return { icon: CheckCircle2, text: "Normal/Healthy", variant: "default" as const, color: "text-success" };
    }
    if (typeNum <= 2 || typeNum >= 6) {
      return { icon: AlertCircle, text: "Attention Needed", variant: "destructive" as const, color: "text-destructive" };
    }
    return { icon: Info, text: "Borderline", variant: "secondary" as const, color: "text-warning" };
  };

  const healthStatus = getHealthStatus();
  const StatusIcon = healthStatus.icon;

  const copyToClipboard = () => {
    const text = `Bristol Type: ${result.bristol_type}\nConfidence: ${result.confidence_score}%\nCharacteristics: ${result.visible_characteristics}\nAnalysis: ${result.detailed_analysis}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied to clipboard",
      description: "Classification result has been copied"
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="border-2 border-primary/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-2">
                <StatusIcon className={`h-6 w-6 ${healthStatus.color}`} />
              </div>
              <div>
                <CardTitle className="text-xl">Classification Result</CardTitle>
                <CardDescription className="text-xs mt-1">
                  AI-powered analysis based on Bristol Stool Scale
                </CardDescription>
              </div>
            </div>
            <Badge variant={healthStatus.variant} className="flex items-center gap-1 px-3 py-1">
              <StatusIcon className="h-3 w-3" />
              {healthStatus.text}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {imageUrl && (
            <Dialog>
              <DialogTrigger asChild>
                <div className="relative rounded-lg overflow-hidden border-2 border-primary/20 cursor-pointer group">
                  <img
                    src={imageUrl}
                    alt="Analyzed stool sample"
                    className="w-full h-48 object-contain bg-muted transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3">
                      <Maximize2 className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl">
                <img
                  src={imageUrl}
                  alt="Analyzed stool sample - Full size"
                  className="w-full h-auto"
                />
              </DialogContent>
            </Dialog>
          )}

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Bristol Type Classification</span>
                <Badge 
                  style={{ backgroundColor: typeColor }}
                  className="text-white text-lg px-4 py-1"
                >
                  {result.bristol_type}
                </Badge>
              </div>
              {bristolInfo && (
                <div className="text-sm text-muted-foreground space-y-2">
                  <p className="font-semibold text-foreground text-base">{bristolInfo.name}</p>
                  <p className="leading-relaxed">{bristolInfo.description}</p>
                  <div className="p-2 rounded bg-background/50 border-l-4 border-primary">
                    <p className="italic text-xs">{bristolInfo.indication}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 rounded-lg bg-muted/50 border">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">AI Confidence Score</span>
                <span className="text-lg font-bold text-primary">{result.confidence_score}%</span>
              </div>
              <Progress value={result.confidence_score} className="h-3" />
              <p className="text-xs text-muted-foreground mt-2">
                {result.confidence_score >= 80 ? "High confidence" : result.confidence_score >= 60 ? "Moderate confidence" : "Low confidence"}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-muted/50 border">
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-primary" />
                Visible Characteristics
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {result.visible_characteristics}
              </p>
            </div>

            {result.detailed_analysis && (
              <div className="p-4 rounded-lg bg-muted/50 border">
                <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-primary" />
                  Detailed Analysis
                </h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                  {result.detailed_analysis}
                </p>
              </div>
            )}

            <Button
              variant="outline"
              className="w-full"
              onClick={copyToClipboard}
            >
              {copied ? (
                <>
                  <CheckCheck className="h-4 w-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Results
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Alert className="border-primary/20 bg-primary/5">
        <Info className="h-4 w-4 text-primary" />
        <AlertDescription className="text-xs leading-relaxed">
          <strong className="text-foreground">Medical Disclaimer:</strong> This AI-based classification is for informational purposes only 
          and should not replace professional medical advice. If you have concerns about your digestive health, 
          please consult a healthcare provider.
        </AlertDescription>
      </Alert>
    </div>
  );
}
