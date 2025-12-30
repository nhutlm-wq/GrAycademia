
export interface Vignette {
  id: string;
  originalThought: string;
  title: string;
  theme: string;
  slides: Slide[];
  createdAt: number;
}

export interface Slide {
  type: 'hook' | 'theory' | 'quote' | 'instruction' | 'reflection';
  content: string;
  filmReference?: string;
  quote?: string;
}

export type View = 'intro' | 'letter' | 'synopses' | 'input' | 'processing' | 'vignette' | 'manifesto' | 'library';
