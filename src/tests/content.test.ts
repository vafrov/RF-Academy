import {describe,expect,it} from 'vitest';
import katex from 'katex';
import {chapters} from '../chapters';
import {completionCount,requiredLessons} from '../chapters/course';
import labs from '../chapters/chapter-0/labs.json';
import lessonsText from '../chapters/chapter-0/lessons.md?raw';
import assessmentText from '../chapters/chapter-0/assessment.md?raw';

describe('course organization and rendered mathematics',()=>{
  it('keeps supplementary statistics and noise out of required progress',()=>{
    const lessons=chapters.flatMap(chapter=>chapter.lessons);
    const optional=lessons.filter(lesson=>lesson.supplementary);
    const required=requiredLessons(lessons);
    expect(optional.map(lesson=>lesson.id)).toEqual(['0.7']);
    expect(requiredLessons(chapters[0].lessons)).toHaveLength(8);
    expect(required).toHaveLength(74);
    expect(completionCount(lessons,['0.0','0.7','0.8'])).toBe(2);
    expect(completionCount(lessons,['0.0','0.8'])).toBe(2);
  });

  it('does not include supplementary-only assessment questions',()=>{
    const assessment=assessmentText.toLowerCase();
    expect(assessment).not.toContain('standard deviation');
    expect(assessment).not.toContain('thermal noise');
    expect(assessment).not.toContain('noise bandwidth');
  });

  it('parses every delimited display and inline equation with KaTeX',()=>{
    const files=[lessonsText,assessmentText];
    const equations=files.flatMap(text=>[...text.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g)].map(match=>match[1]??match[2]));
    expect(equations.length).toBeGreaterThan(20);
    for(const equation of equations) {
      expect(()=>katex.renderToString(equation,{throwOnError:true}),equation).not.toThrow();
    }
    for(const lab of labs) {
      expect(()=>katex.renderToString(lab.model,{throwOnError:true}),lab.id).not.toThrow();
    }
  });
});
