import { RECORD, RULES, Rule, transform } from './rules';

const names = (active: Rule[]) =>
  transform(RECORD, new Set(active), 'en').lines.map((l) => l.value);

describe('transform', () => {
  it('applique les quatre règles', () => {
    expect(transform(RECORD, new Set(RULES), 'en')).toEqual({
      lines: [
        { value: 'Radhwen', field: '' },
        { value: 'TRABELSI', field: '' },
      ],
      label: 'Software engineering student since',
      date: 'September 2024',
    });
  });

  it('rend la donnée brute quand tout est coupé', () => {
    const raw = transform(RECORD, new Set(), 'fr');
    expect(raw.lines.map((l) => l.field)).toEqual(['nom', 'prenom']);
    expect([raw.label, raw.date]).toEqual(['debut', '2024-09-01']);
  });

  it('applique chaque règle indépendamment', () => {
    expect(names(['upper'])).toEqual(['TRABELSI', 'Radhwen']);
    expect(names(['concat'])).toEqual(['Radhwen', 'Trabelsi']);
  });

  it('écrit la date dans la langue de la page', () => {
    expect(transform(RECORD, new Set(RULES), 'fr').date).toBe('septembre 2024');
  });
});
