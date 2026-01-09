import TextBlockData from "./TextBlockData";
import ImageBlockData from "./ImageBlockData";
import { Block } from "@/types/block";

export function renderBlocks(blocks: Block[]) {
  return blocks.map((block, i) => {
    switch (block.type) {
      case "text":
        return <TextBlockData key={i} content={block.content} />;

      case "image":
        return <ImageBlockData key={i} url={block.url} alt={block.alt} />;

      default:
        return null;
    }
  });
}
