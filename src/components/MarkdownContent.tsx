import Markdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

function MarkdownBody({ text }: { text: string }) {
  return (
    <Markdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
      {text}
    </Markdown>
  );
}

const answerBlock =
  /^<details>[ \t]*\r?\n<summary>([^<>\r\n]+)<\/summary>[ \t]*\r?\n([\s\S]*?)^<\/details>[ \t]*$/gm;

export default function MathContent({ text }: { text: string }) {
  const blocks = [...text.matchAll(answerBlock)];
  if (!blocks.length) return <MarkdownBody text={text} />;

  let offset = 0;
  return (
    <>
      {blocks.map((block) => {
        const surrounding = text.slice(offset, block.index);
        offset = block.index + block[0].length;
        return (
          <section className="answer-block" key={block.index}>
            <MarkdownBody text={surrounding} />
            <details>
              <summary>{block[1]}</summary>
              <MarkdownBody text={block[2].trim()} />
            </details>
          </section>
        );
      })}
      <MarkdownBody text={text.slice(offset)} />
    </>
  );
}
