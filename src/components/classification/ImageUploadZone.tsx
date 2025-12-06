import { useCallback, useState } from "react";
import { Upload, X, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploadZoneProps {
  onImageSelect: (file: File) => void;
  disabled?: boolean;
}

export function ImageUploadZone({ onImageSelect, disabled }: ImageUploadZoneProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
      setIsUploaded(true);
      setTimeout(() => setIsUploaded(false), 2000);
    };
    reader.readAsDataURL(file);
    
    onImageSelect(file);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (disabled) return;
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [disabled, handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const clearImage = useCallback(() => {
    setPreview(null);
    setIsUploaded(false);
  }, []);

  return (
    <Card className={cn(
      "border-2 border-dashed transition-all duration-300",
      isDragging && "border-primary bg-primary/5 scale-[1.02]",
      disabled && "opacity-50 cursor-not-allowed",
      preview && "border-solid border-primary/30"
    )}>
      <CardContent className="p-8">
        {preview ? (
          <div className="relative group">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-64 object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            {!disabled && (
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg"
                onClick={clearImage}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            {isUploaded && (
              <div className="absolute top-2 left-2 bg-success text-success-foreground px-3 py-1 rounded-full flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-500">
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm font-medium">Uploaded!</span>
              </div>
            )}
          </div>
        ) : (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={cn(
              "flex flex-col items-center justify-center py-12 text-center transition-all duration-300",
              isDragging && "scale-105"
            )}
          >
            <div className={cn(
              "rounded-full bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-6 mb-4 transition-all duration-300",
              isDragging && "scale-110 rotate-12"
            )}>
              {isDragging ? (
                <Upload className="h-12 w-12 text-primary animate-bounce" />
              ) : (
                <ImageIcon className="h-12 w-12 text-primary" />
              )}
            </div>
            
            <h3 className="text-lg font-semibold mb-2">
              {isDragging ? "Drop your image here" : "Upload Stool Image"}
            </h3>
            
            <p className="text-sm text-muted-foreground mb-4 max-w-sm">
              Drag and drop an image here, or click to select a file
            </p>
            
            <label htmlFor="file-upload">
              <Button
                variant="default"
                disabled={disabled}
                className="transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                <Upload className="h-4 w-4 mr-2" />
                Select Image
              </Button>
            </label>
            
            <input
              id="file-upload"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFileInput}
              disabled={disabled}
            />
            
            <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span>JPEG, PNG, WEBP</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span>Max 1MB</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
