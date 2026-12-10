// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import katex from 'katex';
import App from '../App';
import { chapters, splitLessons } from '../chapters';
import { expansionLabs } from '../labs/expansionSpecs';
import ExpansionLab from '../labs/ExpansionLab';
import MathContent from '../components/MathContent';

const content = import.meta.glob<string>(
  '../chapters/chapter-*/{lessons,assessment,references}.md',
  {
    eager: true,
    query: '?raw',
    import: 'default',
  },
);
const storage = 'rf-academy-progress-v1';

afterEach(() => {
  cleanup();
  localStorage.clear();
  history.replaceState(null, '', '#/');
  vi.restoreAllMocks();
});

async function navigate(path: string) {
  await act(async () => {
    history.replaceState(null, '', path);
    fireEvent(window, new HashChangeEvent('hashchange'));
  });
}

describe('expansion content and routing', () => {
  it('preserves every chapter, stable lesson ID, title, and lab link', () => {
    expect(chapters.map((chapter) => chapter.id)).toEqual(
      Array.from({ length: 17 }, (_, i) => String(i)),
    );
    expect(
      chapters
        .slice(1)
        .flatMap((chapter) =>
          chapter.lessons.filter((lesson) => !lesson.assessment),
        ),
    ).toHaveLength(50);
    const allIds = new Set<string>();
    for (const chapter of chapters) {
      const files = (kind: string) =>
        content[`../chapters/chapter-${chapter.id}/${kind}.md`];
      const source = splitLessons(files('lessons'));
      expect(source.map((section) => [section.id, section.title])).toEqual(
        chapter.lessons.map((lesson) => [lesson.id, lesson.title]),
      );
      expect(
        chapter.lessons.filter((lesson) => lesson.assessment),
      ).toHaveLength(1);
      expect(files('assessment')).toContain('# ');
      expect(files('references')).toContain('# ');
      for (const lesson of chapter.lessons) {
        expect(allIds.has(lesson.id)).toBe(false);
        allIds.add(lesson.id);
      }
      for (const lab of chapter.labs) {
        if ('modelId' in lab)
          expect(
            chapter.lessons.find((lesson) => lesson.id === lab.lesson),
          ).toBeDefined();
      }
    }
  });

  it('compiles every chapter equation and new lab formula with strict KaTeX errors', () => {
    let expressions = 0;
    for (const [path, text] of Object.entries(content)) {
      for (const match of text.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g)) {
        expect(
          () =>
            katex.renderToString(match[1] ?? match[2], { throwOnError: true }),
          path,
        ).not.toThrow();
        expressions++;
      }
    }
    expect(expressions).toBeGreaterThanOrEqual(100);
    for (const lab of expansionLabs) {
      expect(
        () => katex.renderToString(lab.formula, { throwOnError: true }),
        lab.id,
      ).not.toThrow();
    }
  });

  it('preserves stored progress, keeps optional completion separate, and resumes at the next required page', async () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    localStorage.setItem(
      storage,
      JSON.stringify(['0.0', '0.7', '1.1', 'retired-id']),
    );
    render(<App />);
    expect(
      screen
        .getByRole('link', { name: 'Continue learning →' })
        .getAttribute('href'),
    ).toBe('#/lesson/0.1');
    expect(screen.getByText('2/74')).toBeTruthy();
    await navigate('#/lesson/0.7');
    fireEvent.click(screen.getByRole('button', { name: '✓ Completed (undo)' }));
    expect(screen.getByText('2/74')).toBeTruthy();
    expect(JSON.parse(localStorage.getItem(storage)!)).toEqual([
      '0.0',
      '1.1',
      'retired-id',
    ]);
    await navigate('#/lesson/1.5');
    expect(
      await screen.findByRole('heading', { name: 'Chapter 1 assessment' }),
    ).toBeTruthy();
    expect(screen.getByText('1/5')).toBeTruthy();
    const prompt = screen.getAllByText('Answer and grading guidance')[0];
    const answer = prompt.closest('details')!;
    expect(answer.open).toBe(false);
    fireEvent.click(prompt);
    expect(answer.open).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Mark complete' }));
    expect(screen.getByText('3/74')).toBeTruthy();
    expect(screen.getByText('2/5')).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Next →' }).getAttribute('href'),
    ).toBe('#/lesson/2.1');
  });

  it('renders Markdown inside a disclosure without creating arbitrary HTML', async () => {
    const { container } = render(
      <MathContent
        text={
          '<details>\n<summary>Answer</summary>\n\n**Result** $x^2$.\n\n</details>\n\n<script>alert(1)</script>'
        }
      />,
    );
    const summary = await screen.findByText('Answer');
    const details = summary.closest('details')!;
    expect(details.open).toBe(false);
    expect(details.querySelector('strong')?.textContent).toBe('Result');
    expect(details.querySelector('.katex')).toBeTruthy();
    expect(container.querySelector('script')).toBeNull();
  });

  it('moves the selected Gauss radius independently of the curve and resets its readout', async () => {
    const spec = expansionLabs.find((lab) => lab.modelId === 'gauss')!;
    const { container } = render(<ExpansionLab spec={spec} />);
    await screen.findByText('898.76');
    const lab = screen.getByRole('region', { name: spec.title });
    const path = () => container.querySelector('svg path')!.getAttribute('d');
    const marker = () =>
      container.querySelector('svg line[stroke-dasharray]')!.getAttribute('x1');
    const initial = { path: path(), marker: marker() };
    fireEvent.change(within(lab).getByRole('slider', { name: /Radius/ }), {
      target: { value: '0.2' },
    });
    expect(path()).toBe(initial.path);
    expect(marker()).not.toBe(initial.marker);
    expect(within(lab).getByText('224.69')).toBeTruthy();
    fireEvent.click(within(lab).getByRole('button', { name: 'Reset' }));
    expect(marker()).toBe(initial.marker);
    expect(within(lab).getByText('898.76')).toBeTruthy();
  });
});
