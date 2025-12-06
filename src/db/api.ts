import { supabase } from "./supabase";
import type { ClassificationResult } from "@/types/types";

export const classificationApi = {
  async saveClassificationResult(result: Omit<ClassificationResult, "id" | "created_at">) {
    const { data, error } = await supabase
      .from("classification_results")
      .insert([result])
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async getClassificationResults(limit = 20, offset = 0) {
    const { data, error } = await supabase
      .from("classification_results")
      .select("*")
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  async getClassificationById(id: string) {
    const { data, error } = await supabase
      .from("classification_results")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async deleteClassificationResult(id: string) {
    const { error } = await supabase
      .from("classification_results")
      .delete()
      .eq("id", id);

    if (error) throw error;
  }
};
