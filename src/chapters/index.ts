import foundationLessons from './chapter-0/lessons.md?raw';
import foundationLabs from './chapter-0/labs.json';
import manifest from './expansion.json';
import { expansionLabs } from '../labs/expansionSpecs';
import type { ExpansionSpec } from '../labs/expansionSpecs';

type Lesson = {
  id: string;
  title: string;
  supplementary: boolean;
  assessment: boolean;
};
type Chapter = {
  id: string;
  title: string;
  draft: boolean;
  lessons: Lesson[];
  labs: ((typeof foundationLabs)[number] | ExpansionSpec)[];
};

export function splitLessons(text: string) {
  return text
    .split(/(?=^# )/m)
    .filter((section) => section.trim())
    .map((section) => {
      const heading = section.split('\n')[0];
      const id = heading.match(/^# (\d+\.\d+)\b/)?.[1];
      if (!id)
        throw new Error(`Lesson heading needs a stable numeric ID: ${heading}`);
      return {
        id,
        title: heading.slice(2),
        body: section.replace(/^# .*\n/, ''),
      };
    });
}

const expansionChapters = [...manifest.chapters].sort(
  (a, b) => Number(a.id) - Number(b.id),
);

export const chapters: Chapter[] = [
  {
    id: '0',
    title: 'Mathematical Foundations for RF Engineers',
    draft: false,
    lessons: splitLessons(foundationLessons).map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      supplementary: lesson.id === '0.7',
      assessment: lesson.id === '0.8',
    })),
    labs: foundationLabs,
  },
  ...expansionChapters.map((chapter) => ({
    id: chapter.id,
    title: chapter.title,
    draft: true,
    lessons: chapter.lessons.map((lesson, index) => ({
      id: lesson.id,
      title: `${lesson.id} ${lesson.title}`,
      supplementary: false,
      assessment: index === chapter.lessons.length - 1,
    })),
    labs: expansionLabs.filter((lab) =>
      lab.lesson.startsWith(`${chapter.id}.`),
    ),
  })),
];
