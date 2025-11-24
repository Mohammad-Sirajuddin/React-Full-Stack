export type Category = "Pipe" | "Valve" | "Flange" | "Elbow";

export interface CadPart {
  id: number;
  name: string;
  category: Category;
  material: string;
  diameter: number;
}

export const Parts: CadPart[] = [];

