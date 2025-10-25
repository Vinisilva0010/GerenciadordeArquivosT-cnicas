
// Enum for document categories to ensure consistency
export enum Category {
  Materials = "Materiais",
  Equipment = "Equipamentos",
  Standards = "Normas",
  Procedures = "Procedimentos",
}

// Interface representing a single technical specification document
export interface TechnicalSpecification {
  id: number;
  name: string;
  category: Category;
  description: string;
  tags: string[];
  file: File;
  fileName: string;
  fileType: string;
  uploadDate: string; // ISO string format for date
}
