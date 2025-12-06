import type { LLMAnalysisResponse } from "@/types/types";

const APP_ID = import.meta.env.VITE_APP_ID;
const LLM_API_URL = "https://api-integrations.appmedo.com/app-806wrl0b1yip/api-rLob8RdzAOl9/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse";

export async function analyzeStoolImage(imageBase64: string, mimeType: string): Promise<LLMAnalysisResponse> {
  const prompt = `You are a medical AI assistant specialized in analyzing human stool images using the Bristol Stool Scale (BSFS).

Analyze this stool image and provide:
1. Bristol Stool Scale classification (Type1-Type7)
2. Visible characteristics description
3. Confidence score (0-100)
4. Detailed analysis

Bristol Stool Scale Reference:
- Type 1: Separate hard lumps (severe constipation)
- Type 2: Lumpy and sausage-like (mild constipation)
- Type 3: Sausage with cracks on surface (normal)
- Type 4: Smooth, soft sausage or snake (ideal/normal)
- Type 5: Soft blobs with clear-cut edges (lacking fiber)
- Type 6: Mushy consistency with ragged edges (mild diarrhea)
- Type 7: Entirely liquid, no solid pieces (severe diarrhea)

Respond in JSON format:
{
  "bristol_type": "Type1-7",
  "visible_characteristics": "detailed description",
  "confidence_score": 0-100,
  "detailed_analysis": "comprehensive analysis"
}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: mimeType,
              data: imageBase64
            }
          }
        ]
      }
    ]
  };

  try {
    const response = await fetch(LLM_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-App-Id": APP_ID
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let fullText = "";

    if (!reader) {
      throw new Error("Response body is not readable");
    }

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          try {
            const jsonData = JSON.parse(line.slice(6));
            const text = jsonData.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              fullText += text;
            }
          } catch (e) {
            console.error("Error parsing SSE data:", e);
          }
        }
      }
    }

    const jsonMatch = fullText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No valid JSON found in response");
    }

    const analysisResult = JSON.parse(jsonMatch[0]) as LLMAnalysisResponse;
    
    if (!analysisResult.bristol_type || !analysisResult.visible_characteristics) {
      throw new Error("Incomplete analysis result");
    }

    return analysisResult;
  } catch (error) {
    console.error("LLM analysis error:", error);
    throw new Error(`Failed to analyze image: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}
