export type AnalogyCategory = 'Food' | 'Housing' | 'Luxury' | 'Transport' | 'Education' | 'Health' | 'All';

export type Analogy = {
  id: string;
  title: string;
  narrative: string;
  source: string;
  category: Exclude<AnalogyCategory, 'All'>;
  image?: {
    src: string;
    hint: string;
    width: number;
    height: number;
  };
};

export const analogyCategories: AnalogyCategory[] = ['All', 'Food', 'Housing', 'Luxury', 'Transport', 'Education', 'Health'];
