import foundationLessons from './chapter-0/lessons.md?raw';
import foundationAssessment from './chapter-0/assessment.md?raw';
import foundationReferences from './chapter-0/references.md?raw';
import foundationLabs from './chapter-0/labs.json';
import manifest from './expansion.json';
import {expansionLabs} from '../labs/expansionSpecs';
import type {ExpansionSpec} from '../labs/expansionSpecs';

type Lesson = {
  id: string;
  title: string;
  body: string;
  supplementary: boolean;
  assessment: boolean;
};
type Chapter = {
  id: string;
  title: string;
  draft: boolean;
  lessons: Lesson[];
  assessment: string;
  references: string;
  labs: (typeof foundationLabs[number] | ExpansionSpec)[];
};

function parseLessons(text: string, assessmentId: string): Lesson[] {
  return text.split(/(?=^# )/m).filter(section => section.trim()).map(section => {
    const heading = section.split('\n')[0];
    const id = heading.match(/^# (\d+\.\d+)\b/)?.[1];
    if (!id) throw new Error(`Lesson heading needs a stable numeric ID: ${heading}`);
    return {
      id,
      title: heading.slice(2),
      body: section,
      supplementary: id === '0.7',
      assessment: id === assessmentId,
    };
  });
}

const content = import.meta.glob<string>('./chapter-*/*.md', {
  eager: true, query: '?raw', import: 'default',
});

function readContent(path: string): string {
  const text = content[path];
  if (!text) throw new Error(`Missing chapter content at ${path}`);
  return text;
}

const expansionChapters = [...manifest.chapters].sort((a, b) => Number(a.id) - Number(b.id));

export const chapters: Chapter[] = [{
  id: '0',
  title: 'Mathematical Foundations for RF Engineers',
  draft: false,
  lessons: parseLessons(foundationLessons, '0.8'),
  assessment: foundationAssessment,
  references: foundationReferences,
  labs: foundationLabs,
}, ...expansionChapters.map(chapter => {
  const path = `./chapter-${chapter.id}`;
  const lessons = parseLessons(readContent(`${path}/lessons.md`), chapter.lessons.at(-1)!.id);
  if (lessons.map(lesson => lesson.id).join() !== chapter.lessons.map(lesson => lesson.id).join()) {
    throw new Error(`Chapter ${chapter.id} lesson IDs or ordering differ from the manifest`);
  }
  return {
    id: chapter.id,
    title: chapter.title,
    draft: true,
    lessons,
    assessment: readContent(`${path}/assessment.md`),
    references: readContent(`${path}/references.md`),
    labs: expansionLabs.filter(lab => lab.lesson.startsWith(`${chapter.id}.`)),
  };
})];
