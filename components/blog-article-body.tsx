import Image from "next/image";
import type { ArticleBlock } from "@/lib/blog/articles";

type Props = {
  blocks: ArticleBlock[];
};

export default function BlogArticleBody({ blocks }: Props) {
  return (
    <div className="space-y-6 text-[15px] leading-relaxed text-zinc-300 md:text-base">
      {blocks.map((block, i) => {
        if (block.type === "p") {
          return (
            <p key={i} className="text-zinc-300">
              {block.text}
            </p>
          );
        }
        if (block.type === "h2") {
          return (
            <h2
              key={i}
              className="border-b border-cyan-400/15 pb-2 pt-2 text-xl font-semibold tracking-tight text-zinc-50 first:pt-0 md:text-2xl"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul
              key={i}
              className="list-none space-y-3 rounded-xl border border-white/10 bg-[#141414] p-5 text-zinc-300"
            >
              {block.items.map((item, j) => (
                <li key={j} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/90"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "img") {
          return (
            <figure key={i} className="space-y-2">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a]">
                <Image
                  src={block.src}
                  alt={block.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 42rem, 100vw"
                />
              </div>
              {block.caption ? (
                <figcaption className="text-center text-xs text-zinc-500">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }
        return null;
      })}
    </div>
  );
}
