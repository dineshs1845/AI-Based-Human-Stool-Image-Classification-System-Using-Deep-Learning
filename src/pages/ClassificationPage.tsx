import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Sidebar } from "@/components/common/Sidebar";
import { ImageUploadZone } from "@/components/classification/ImageUploadZone";
import { BristolScaleReference } from "@/components/classification/BristolScaleReference";
import { ClassificationResult } from "@/components/classification/ClassificationResult";
import { HistoryList } from "@/components/classification/HistoryList";
import { validateImageFile, compressImage, fileToBase64 } from "@/lib/image-utils";
import { analyzeStoolImage } from "@/services/llm-service";
import { classificationApi } from "@/db/api";
import { supabase } from "@/db/supabase";
import { useToast } from "@/hooks/use-toast";
import { Loader2, AlertCircle, Sparkles, RotateCcw } from "lucide-react";
import type { LLMAnalysisResponse } from "@/types/types";

export default function ClassificationPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [result, setResult] = useState<LLMAnalysisResponse | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshHistory, setRefreshHistory] = useState(0);
  const { toast } = useToast();

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
    setImageUrl(null);
  };

  const handleNewAnalysis = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
    setImageUrl(null);
    setUploadProgress(0);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setProcessing(true);
    setError(null);
    setUploadProgress(0);

    try {
      const validation = validateImageFile(selectedFile);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      setUploadProgress(10);

      let fileToUpload = selectedFile;
      const fileSizeKB = selectedFile.size / 1024;
      
      if (fileSizeKB > 1024) {
        toast({
          title: "Compressing image",
          description: "Image is larger than 1MB, compressing automatically..."
        });
        
        fileToUpload = await compressImage(selectedFile);
        const compressedSizeKB = (fileToUpload.size / 1024).toFixed(2);
        
        toast({
          title: "Compression complete",
          description: `Image compressed to ${compressedSizeKB}KB`
        });
      }

      setUploadProgress(30);

      const fileName = `${Date.now()}_${fileToUpload.name.replace(/[^\x00-\x7F]/g, "")}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("app-806wrl0b1yip_stool_images")
        .upload(fileName, fileToUpload, {
          cacheControl: "3600",
          upsert: false
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("app-806wrl0b1yip_stool_images")
        .getPublicUrl(uploadData.path);

      setImageUrl(publicUrl);
      setUploadProgress(50);

      const base64Image = await fileToBase64(fileToUpload);
      setUploadProgress(60);

      toast({
        title: "Analyzing image",
        description: "AI is analyzing the stool sample..."
      });

      const analysisResult = await analyzeStoolImage(base64Image, fileToUpload.type);
      setUploadProgress(80);

      await classificationApi.saveClassificationResult({
        image_url: publicUrl,
        bristol_type: analysisResult.bristol_type,
        visible_characteristics: analysisResult.visible_characteristics,
        confidence_score: analysisResult.confidence_score,
        analysis_details: { detailed_analysis: analysisResult.detailed_analysis }
      });

      setUploadProgress(100);
      setResult(analysisResult);
      setRefreshHistory(prev => prev + 1);

      toast({
        title: "Analysis complete",
        description: "Classification result is ready"
      });

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      toast({
        title: "Analysis failed",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setProcessing(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 animated-gradient-bg pointer-events-none" />
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />
      </div>

      <Sidebar />

      <main className="relative z-10 xl:ml-80 transition-all duration-300">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="mb-8 text-center animate-in fade-in slide-in-from-top-4 duration-700 xl:mt-0 mt-16">
            <h1 className="text-4xl font-bold mb-3 gradient-text">
              AI Stool Classification System
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Advanced AI-powered analysis using the Bristol Stool Scale to assess digestive health 
              and identify potential conditions
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              <div id="upload-section" className="animate-in fade-in slide-in-from-left-4 duration-700">
                <ImageUploadZone
                  onImageSelect={handleImageSelect}
                  disabled={processing}
                />
              </div>

              {selectedFile && !result && (
                <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <Button
                    onClick={handleAnalyze}
                    disabled={processing}
                    size="lg"
                    className="w-full transition-all duration-300 hover:scale-[1.02] shadow-lg"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5 mr-2" />
                        Analyze Image
                      </>
                    )}
                  </Button>

                  {processing && uploadProgress > 0 && (
                    <div className="space-y-2">
                      <Progress value={uploadProgress} className="h-3" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Processing: {uploadProgress}%</span>
                        <span>
                          {uploadProgress < 30 && "Preparing image..."}
                          {uploadProgress >= 30 && uploadProgress < 60 && "Uploading..."}
                          {uploadProgress >= 60 && uploadProgress < 80 && "AI analyzing..."}
                          {uploadProgress >= 80 && "Saving results..."}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {error && (
                <Alert variant="destructive" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {result && (
                <>
                  <ClassificationResult result={result} imageUrl={imageUrl || undefined} />
                  <Button
                    onClick={handleNewAnalysis}
                    variant="outline"
                    size="lg"
                    className="w-full transition-all duration-300 hover:scale-[1.02]"
                  >
                    <RotateCcw className="h-5 w-5 mr-2" />
                    New Analysis
                  </Button>
                </>
              )}

              <div id="history-section" className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                <HistoryList refreshTrigger={refreshHistory} />
              </div>
            </div>

            <div id="reference-section" className="xl:col-span-1 animate-in fade-in slide-in-from-right-4 duration-700">
              <BristolScaleReference />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
