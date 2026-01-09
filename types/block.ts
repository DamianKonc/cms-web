export type TextBlockType = {
  type: "text";
  content: string;
};

export type ImageBlockType = {
  type: "image";
  url: string;
  alt?: string;
};

export type Block = TextBlockType | ImageBlockType;
