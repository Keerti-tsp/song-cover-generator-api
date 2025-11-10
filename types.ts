export interface FormData {
  width: number;
  height: number;
  size: number;
  title: string;
  version?: string;
  details?: string;
  prompt?: string;
  model: string;
}

export interface TextElement {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontWeight: 'normal' | 'bold';
  fontFamily: string;
}

export interface GeneratedImageData {
  url: string;
}