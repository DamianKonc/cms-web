import Image from "next/image";

interface ImageBlockProps {
  url: string;
  alt?: string;
}

export default function ImageBlockData({ url, alt }: ImageBlockProps) {
  return (
    <figure className="my-8">
      <Image
        src={url}
        alt={alt ?? ""}
        width={1200}
        height={800}
        className="w-full h-auto rounded-lg"
      />
      {alt && (
        <figcaption className="text-sm text-gray-500 mt-2">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}
