export interface ClassificationResult {
  id: string;
  image_url: string;
  bristol_type: string;
  visible_characteristics: string | null;
  confidence_score: number | null;
  analysis_details: Record<string, unknown> | null;
  created_at: string;
}

export interface BristolStoolType {
  type: string;
  name: string;
  description: string;
  characteristics: string;
  indication: string;
}

export interface LLMAnalysisResponse {
  bristol_type: string;
  visible_characteristics: string;
  confidence_score: number;
  detailed_analysis: string;
}
