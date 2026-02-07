export type ProjectCategory = 
  | 'Type Design' 
  | 'Illustration' 
  | 'Book Cover Design' 
  | 'Editorial Design' 
  | 'Poster Design' 
  | 'Typography' 
  | 'Editorial' 
  | 'Branding';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  imageUrl: string;
  rotation: number;
  description: string;
  longDescription?: string;
  additionalImages?: string[];
}

export interface DoodleProps {
  className?: string;
  delay?: number;
}