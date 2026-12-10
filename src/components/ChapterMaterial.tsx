import { use } from 'react';
import foundationLessons from '../chapters/chapter-0/lessons.md?raw';
import foundationAssessment from '../chapters/chapter-0/assessment.md?raw';
import foundationReferences from '../chapters/chapter-0/references.md?raw';
import { splitLessons } from '../chapters';
import MathContent from './MathContent';

type Material = 'lessons' | 'assessment' | 'references';
const foundation = {
  lessons: foundationLessons,
  assessment: foundationAssessment,
  references: foundationReferences,
};

const sources = import.meta.glob<string>(
  [
    '../chapters/chapter-*/{lessons,assessment,references}.md',
    '!../chapters/chapter-0/**',
  ],
  { query: '?raw', import: 'default' },
);
const loading = new Map<string, Promise<string>>();

function loadMaterial(chapter: string, material: Material): Promise<string> {
  const path = `../chapters/chapter-${chapter}/${material}.md`;
  const cached = loading.get(path);
  if (cached) return cached;
  const load = sources[path];
  if (!load) throw new Error(`Chapter ${chapter} is missing ${material}`);
  const pending = load();
  loading.set(path, pending);
  return pending;
}

function Assessment({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(?=^# )/m)
        .filter((section) => section.trim())
        .map((section, index) => {
          const match = section.match(/^\s*(Answers:|Solutions:)/m);
          if (!match || match.index === undefined)
            return <MathContent key={index} text={section} />;
          return (
            <section key={index}>
              <MathContent text={section.slice(0, match.index)} />
              <details>
                <summary>Reveal answers and solutions</summary>
                <MathContent text={section.slice(match.index)} />
              </details>
            </section>
          );
        })}
    </>
  );
}

export default function ChapterMaterial({
  chapter,
  material,
  lesson,
}: {
  chapter: string;
  material: Material;
  lesson?: string;
}) {
  const text =
    chapter === '0'
      ? foundation[material]
      : use(loadMaterial(chapter, material));
  if (material === 'assessment') return <Assessment text={text} />;
  if (material === 'references') return <MathContent text={text} />;
  const section = splitLessons(text).find((section) => section.id === lesson);
  if (!section)
    throw new Error(`Lesson ${lesson} is missing from Chapter ${chapter}`);
  return <MathContent text={section.body} />;
}
