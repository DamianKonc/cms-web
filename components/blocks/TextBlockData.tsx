interface TextBlockProps {
  content: string;
}

export default function TextBlockData({ content }: TextBlockProps) {
  return (
    <section className="prose max-w-none">
      <p dangerouslySetInnerHTML={{ __html: content }} />
    </section>
  );
}
