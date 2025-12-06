import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { History, ExternalLink, Trash2 } from "lucide-react";
import { classificationApi } from "@/db/api";
import type { ClassificationResult } from "@/types/types";
import { getBristolTypeColor } from "@/constants/bristol-scale";
import { useToast } from "@/hooks/use-toast";

interface HistoryListProps {
  onResultClick?: (result: ClassificationResult) => void;
  refreshTrigger?: number;
}

export function HistoryList({ onResultClick, refreshTrigger }: HistoryListProps) {
  const [results, setResults] = useState<ClassificationResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadHistory();
  }, [refreshTrigger]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await classificationApi.getClassificationResults(10);
      setResults(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load classification history",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await classificationApi.deleteClassificationResult(id);
      setResults(results.filter(r => r.id !== id));
      setDeleteConfirm(null);
      toast({
        title: "Success",
        description: "Classification result deleted"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete classification result",
        variant: "destructive"
      });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Recent Classifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full bg-muted" />
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Recent Classifications
        </CardTitle>
        <CardDescription>
          Your previous stool analysis results
        </CardDescription>
      </CardHeader>
      <CardContent>
        {results.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <History className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No classification history yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {results.map((result) => {
              const typeColor = getBristolTypeColor(result.bristol_type);
              
              return (
                <div
                  key={result.id}
                  className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                >
                  <div 
                    className="flex-shrink-0 w-16 h-16 rounded overflow-hidden border cursor-pointer"
                    onClick={() => onResultClick?.(result)}
                  >
                    <img
                      src={result.image_url}
                      alt="Sample"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div 
                    className="flex-1 min-w-0 cursor-pointer"
                    onClick={() => onResultClick?.(result)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Badge 
                        style={{ backgroundColor: typeColor }}
                        className="text-white text-xs"
                      >
                        {result.bristol_type}
                      </Badge>
                      {result.confidence_score && (
                        <span className="text-xs text-muted-foreground">
                          {result.confidence_score}% confidence
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {result.visible_characteristics}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDate(result.created_at)}
                    </p>
                  </div>
                  
                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onResultClick?.(result)}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteConfirm(result.id);
                      }}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>

      <AlertDialog open={!!deleteConfirm} onOpenChange={(open) => !open && setDeleteConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Classification Result?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The classification result and associated data will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteConfirm) {
                  handleDelete(deleteConfirm);
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
