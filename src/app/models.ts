export type SectionType = 'hero' | 'about' | 'feature' | 'image' | 'video' | 'button';

export interface TemplateModel {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  config: PageData;
}

export interface PageData {
  theme: Theme;
  header: HeaderData;
  sections: Section[];
}

export interface Theme {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
}

export interface HeaderData {
  logo: string;
  title: string;
  subtitle: string;
    layout?: {
    direction: string;
    justifyContent: string;
    alignItems: string;
  };
}

export interface Section {
  id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  content?: string;
  imageUrl?: string;
  buttonText?: string;
  videoUrl?: string;
  items?: string[];
  styles: {
    textColor?: string;
    backgroundColor?: string;
    fontSize?: number;
    fontFamily?: string;
    bold?: boolean;
    italic?: boolean;
  };
}
