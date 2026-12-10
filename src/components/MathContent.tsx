import { lazy, Suspense } from 'react';

const MarkdownContent = lazy(() => import('./MarkdownContent'));

export default function MathContent({ text }: { text: string }) {
  return (
    <Suspense fallback={<p>Loading mathematics…</p>}>
      <MarkdownContent text={text} />
    </Suspense>
  );
}
