export type CourseLesson={id:string;supplementary:boolean};

export function requiredLessons<T extends CourseLesson>(lessons:T[]):T[] {
  return lessons.filter(lesson=>!lesson.supplementary);
}

export function completionCount<T extends CourseLesson>(lessons:T[],completedIds:string[]):number {
  const completed=new Set(completedIds);
  return requiredLessons(lessons).filter(lesson=>completed.has(lesson.id)).length;
}
