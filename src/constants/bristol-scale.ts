import type { BristolStoolType } from "@/types/types";

export const BRISTOL_STOOL_SCALE: BristolStoolType[] = [
  {
    type: "Type1",
    name: "Separate Hard Lumps",
    description: "Separate hard lumps, like nuts (hard to pass)",
    characteristics: "Hard, dry, lumpy appearance",
    indication: "Severe constipation - indicates very slow transit time"
  },
  {
    type: "Type2",
    name: "Lumpy and Sausage-like",
    description: "Sausage-shaped but lumpy",
    characteristics: "Lumpy texture, formed but rough",
    indication: "Mild constipation - indicates slow transit time"
  },
  {
    type: "Type3",
    name: "Sausage with Cracks",
    description: "Like a sausage but with cracks on the surface",
    characteristics: "Formed with visible surface cracks",
    indication: "Normal - healthy stool with adequate fiber"
  },
  {
    type: "Type4",
    name: "Smooth Soft Sausage",
    description: "Like a sausage or snake, smooth and soft",
    characteristics: "Smooth, soft, well-formed",
    indication: "Ideal/Normal - optimal stool consistency"
  },
  {
    type: "Type5",
    name: "Soft Blobs",
    description: "Soft blobs with clear-cut edges",
    characteristics: "Soft pieces with defined edges",
    indication: "Lacking fiber - borderline normal/diarrhea"
  },
  {
    type: "Type6",
    name: "Mushy Consistency",
    description: "Fluffy pieces with ragged edges, mushy stool",
    characteristics: "Mushy, poorly formed pieces",
    indication: "Mild diarrhea - indicates fast transit time"
  },
  {
    type: "Type7",
    name: "Entirely Liquid",
    description: "Watery, no solid pieces, entirely liquid",
    characteristics: "Completely liquid, no form",
    indication: "Severe diarrhea - indicates very fast transit time"
  }
];

export function getBristolTypeInfo(type: string): BristolStoolType | undefined {
  return BRISTOL_STOOL_SCALE.find(scale => scale.type === type);
}

export function getBristolTypeColor(type: string): string {
  const typeNum = Number.parseInt(type.replace("Type", ""));
  
  if (typeNum <= 2) return "hsl(var(--warning))";
  if (typeNum >= 3 && typeNum <= 4) return "hsl(var(--success))";
  if (typeNum >= 5 && typeNum <= 6) return "hsl(var(--accent))";
  if (typeNum === 7) return "hsl(var(--destructive))";
  
  return "hsl(var(--muted))";
}
