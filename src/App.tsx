import { Suspense, useEffect, useState, useSyncExternalStore } from 'react';
import 'katex/dist/katex.min.css';
import { version } from '../package.json';
import { chapters } from './chapters';
import { completionCount, requiredLessons } from './chapters/course';
import Lab from './labs/Lab';
import ExpansionLab from './labs/ExpansionLab';
import ChapterMaterial from './components/ChapterMaterial';
import './App.css';

const storageKey = 'rf-academy-progress-v1';
const lessons = chapters.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({ ...lesson, chapter })),
);
const required = requiredLessons(lessons);
const supplementary = lessons.filter((lesson) => lesson.supplementary);
const tabs = ['learn', 'explore', 'practice', 'references'] as const;
type Tab = (typeof tabs)[number];

function readProgress(): string[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(storageKey) || '[]',
    );
    return Array.isArray(stored)
      ? stored.filter((id): id is string => typeof id === 'string')
      : [];
  } catch (error) {
    console.error('Unable to read saved RF Academy progress.', error);
    return [];
  }
}

function subscribeToLocation(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function readLocation() {
  return window.location.hash;
}

function hrefFor(id: string, tab?: Tab) {
  return id === 'home' ? '#/' : `#/lesson/${id}${tab ? `/${tab}` : ''}`;
}

export default function App() {
  const hash = useSyncExternalStore(subscribeToLocation, readLocation);
  const [, selected, requestedTab] =
    hash.match(/^#\/lesson\/(\d+\.\d+)(?:\/(\w+))?$/) ?? [];
  const lesson = lessons.find((item) => item.id === selected);
  const chapterId = lesson?.chapter.id;
  const mode =
    tabs.find((tab) => tab === requestedTab) ??
    (lesson?.assessment && lesson.chapter.draft ? 'practice' : 'learn');
  const [done, setDone] = useState(readProgress);
  const [chapterToggles, setChapterToggles] = useState<Record<string, boolean>>(
    {},
  );
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [hash]);

  const navigation = lesson?.supplementary ? supplementary : required;
  const index = navigation.findIndex((item) => item.id === selected);
  const completed = completionCount(lessons, done);
  const progress = (completed / required.length) * 100;
  const labs =
    lesson?.chapter.labs.filter(
      (lab) =>
        lab.lesson === lesson.id || lab.lesson.startsWith(`${lesson.id}.`),
    ) ?? [];
  const nextRequired = required.find((item) => !done.includes(item.id));

  function toggleCompletion() {
    if (!lesson) return;
    const next = done.includes(lesson.id)
      ? done.filter((id) => id !== lesson.id)
      : [...done, lesson.id];
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch (error) {
      console.error(
        'Unable to save RF Academy progress; this completion is only in memory.',
        error,
      );
    }
  }

  return (
    <div className="shell">
      <aside>
        <div className="brand">
          <span className="mark">∿</span>
          <div>
            RF ACADEMY<small>Engineering workspace</small>
          </div>
        </div>
        <div className="progress">
          <span>
            Required progress{' '}
            <b>
              {completed}/{required.length}
            </b>
          </span>
          <div>
            <i style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button
          className="mobile-nav-toggle"
          aria-controls="course-nav"
          aria-expanded={mobileNav}
          onClick={() => setMobileNav(!mobileNav)}
        >
          Course navigation
        </button>
        <nav
          id="course-nav"
          className={mobileNav ? 'mobile-open' : ''}
          aria-label="Course navigation"
        >
          <a
            className={!lesson ? 'active' : ''}
            aria-current={!lesson ? 'page' : undefined}
            href={hrefFor('home')}
            onClick={() => setMobileNav(false)}
          >
            Overview
          </a>
          {chapters.map((chapter) => {
            const isOpen =
              chapterToggles[chapter.id] ?? chapter.id === (chapterId ?? '0');
            return (
              <section key={chapter.id} className="nav-chapter">
                <h4>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`nav-chapter-${chapter.id}`}
                    onClick={() =>
                      setChapterToggles((previous) => ({
                        ...previous,
                        [chapter.id]: !isOpen,
                      }))
                    }
                  >
                    <span className="chapter-label">
                      Chapter {chapter.id} {chapter.draft && '· Review draft'}
                    </span>
                    <span>{chapter.title}</span>
                  </button>
                </h4>
                <div id={`nav-chapter-${chapter.id}`} hidden={!isOpen}>
                  {chapter.lessons
                    .filter((item) => !item.supplementary)
                    .map((item) => (
                      <a
                        key={item.id}
                        href={hrefFor(item.id)}
                        className={selected === item.id ? 'active' : ''}
                        aria-current={selected === item.id ? 'page' : undefined}
                        onClick={() => setMobileNav(false)}
                      >
                        {done.includes(item.id) ? '✓ ' : ''}
                        {item.title}
                      </a>
                    ))}
                </div>
              </section>
            );
          })}
          {supplementary.length > 0 && (
            <section>
              <h4>SUPPLEMENTARY</h4>
              {supplementary.map((item) => (
                <a
                  key={item.id}
                  href={hrefFor(item.id)}
                  className={selected === item.id ? 'active' : ''}
                  aria-current={selected === item.id ? 'page' : undefined}
                  onClick={() => setMobileNav(false)}
                >
                  {done.includes(item.id) ? '✓ ' : ''}
                  {item.title.replace(/^\d+\.\d+ /, '')}
                </a>
              ))}
            </section>
          )}
        </nav>
        <p className="muted version">v{version} · local review draft</p>
      </aside>
      <main>
        {!lesson ? (
          <>
            <div className="eyebrow">
              ANTENNA ENGINEERING / COURSE DASHBOARD
            </div>
            <h1>From mathematics to radiation.</h1>
            <p className="intro">
              Build your physical intuition, work through the mathematics, and
              experiment with analytical RF models.
            </p>
            <div className="metrics">
              <div>
                <small>Required course pages</small>
                <b>{required.length}</b>
              </div>
              <div>
                <small>Interactive labs</small>
                <b>
                  {chapters.reduce(
                    (sum, chapter) => sum + chapter.labs.length,
                    0,
                  )}
                </b>
              </div>
              <div>
                <small>Completed</small>
                <b>{Math.round(progress)}%</b>
              </div>
            </div>
            {nextRequired && (
              <a className="button primary" href={hrefFor(nextRequired.id)}>
                Continue learning →
              </a>
            )}
            {chapters.map((chapter) => (
              <details
                className="panel chapter-card"
                key={chapter.id}
                open={
                  chapter.id === '0' || chapter.id === nextRequired?.chapter.id
                    ? true
                    : undefined
                }
              >
                <summary>
                  <span className="eyebrow">
                    CHAPTER {chapter.id} ·{' '}
                    {chapter.draft ? 'REVIEW DRAFT' : 'FOUNDATION'}
                  </span>
                  <span className="chapter-card-title">{chapter.title}</span>
                  <span className="muted">
                    {completionCount(chapter.lessons, done)}/
                    {requiredLessons(chapter.lessons).length} complete
                  </span>
                </summary>
                {chapter.id === '0' && (
                  <p>
                    Vectors, calculus, phasors, wave mathematics, RF power, and
                    impedance.
                  </p>
                )}
                <div className="lessonlist">
                  {chapter.lessons
                    .filter((item) => !item.supplementary)
                    .map((item) => (
                      <a key={item.id} href={hrefFor(item.id)}>
                        {item.title}
                        <span>{done.includes(item.id) ? '✓' : '→'}</span>
                      </a>
                    ))}
                </div>
              </details>
            ))}
            {supplementary.length > 0 && (
              <section className="panel">
                <div className="eyebrow">OPTIONAL MATERIAL</div>
                <h2>Statistics and noise</h2>
                <p>
                  Supplementary foundations for measurement uncertainty and
                  receiver noise.
                </p>
                {supplementary.map((item) => (
                  <a className="button" key={item.id} href={hrefFor(item.id)}>
                    {item.title} →
                  </a>
                ))}
              </section>
            )}
          </>
        ) : (
          <>
            <div className="eyebrow">
              CHAPTER {lesson.chapter.id} / {lesson.id}
              {lesson.supplementary ? ' · SUPPLEMENTARY' : ''}
              {lesson.chapter.draft ? ' · REVIEW DRAFT' : ''}
            </div>
            <h1>{lesson.title.replace(/^\d+\.\d+ /, '')}</h1>
            <p className="muted">
              Chapter progress{' '}
              <b>
                {completionCount(lesson.chapter.lessons, done)}/
                {requiredLessons(lesson.chapter.lessons).length}
              </b>
            </p>
            <nav className="tabs" aria-label="Lesson sections">
              {tabs.map((tab) => (
                <a
                  key={tab}
                  className={`button ${mode === tab ? 'active' : ''}`}
                  aria-current={mode === tab ? 'page' : undefined}
                  href={hrefFor(lesson.id, tab)}
                >
                  {tab}
                  {tab === 'explore' ? ` (${labs.length})` : ''}
                </a>
              ))}
            </nav>
            {mode === 'learn' && (
              <article className="panel" key={lesson.id}>
                <Suspense fallback={<p>Loading lesson…</p>}>
                  <ChapterMaterial
                    chapter={lesson.chapter.id}
                    material="lessons"
                    lesson={lesson.id}
                  />
                </Suspense>
                {lesson.assessment && (
                  <a className="button" href={hrefFor(lesson.id, 'practice')}>
                    Open assessment →
                  </a>
                )}
              </article>
            )}
            {mode === 'explore' &&
              (labs.length ? (
                labs.map((lab) =>
                  'modelId' in lab ? (
                    <ExpansionLab key={lab.id} spec={lab} />
                  ) : (
                    <Lab key={lab.id} spec={lab} />
                  ),
                )
              ) : (
                <p>No dedicated laboratory for this section.</p>
              ))}
            {mode === 'practice' && (
              <article className="panel" key={lesson.chapter.id}>
                <Suspense fallback={<p>Loading assessment…</p>}>
                  {lesson.assessment && lesson.chapter.draft && (
                    <ChapterMaterial
                      chapter={lesson.chapter.id}
                      material="lessons"
                      lesson={lesson.id}
                    />
                  )}
                  <ChapterMaterial
                    chapter={lesson.chapter.id}
                    material="assessment"
                  />
                </Suspense>
              </article>
            )}
            {mode === 'references' && (
              <article className="panel">
                <Suspense fallback={<p>Loading references…</p>}>
                  <ChapterMaterial
                    chapter={lesson.chapter.id}
                    material="references"
                  />
                </Suspense>
              </article>
            )}
            <footer>
              {index > 0 ? (
                <a className="button" href={hrefFor(navigation[index - 1].id)}>
                  ← Previous
                </a>
              ) : (
                <button disabled>← Previous</button>
              )}
              <button className="primary" onClick={toggleCompletion}>
                {done.includes(lesson.id)
                  ? '✓ Completed (undo)'
                  : lesson.supplementary
                    ? 'Mark optional complete'
                    : 'Mark complete'}
              </button>
              {index >= 0 && index < navigation.length - 1 ? (
                <a className="button" href={hrefFor(navigation[index + 1].id)}>
                  Next →
                </a>
              ) : (
                <button disabled>Next →</button>
              )}
            </footer>
          </>
        )}
      </main>
    </div>
  );
}
