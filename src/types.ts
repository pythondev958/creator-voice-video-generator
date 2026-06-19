export type TemplateId =
  | "black-rings"
  | "dark-blue"
  | "green-recovery"
  | "minimal-text"
  | "square-pulse"
  | "orbital-lines"
  | "quick-bars";

export type TextColorId = "white" | "light-grey" | "soft-gold" | "light-green";

export type CanvasText = {
  title: string;
  subtitle: string;
  footer: string;
  color: TextColorId;
};

export type VideoFormat = {
  id: "mobile";
  label: string;
  width: number;
  height: number;
  description: string;
};

export type TemplateOption = {
  id: TemplateId;
  name: string;
  description: string;
};

export type GeneratedVideo = {
  url: string;
  blob: Blob;
  filename: string;
};


