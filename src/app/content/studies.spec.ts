import { FIELDS, credits } from './studies';

describe('plan d’études', () => {
  const courses = FIELDS.flatMap((f) => f.courses);

  it('compte 180 crédits ECTS', () => expect(credits(courses)).toBe(180));

  it.each([1, 2, 3, 4, 5, 6])('compte 30 crédits au semestre %i', (semester) => {
    expect(credits(courses.filter((x) => x.semester === semester))).toBe(30);
  });
});
