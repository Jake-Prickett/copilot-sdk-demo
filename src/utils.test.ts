import { add, greet, formatDate } from './utils';

describe('utils', () => {
  test('add returns correct sum', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });

  test('greet returns greeting', () => {
    expect(greet('World')).toBe('Hello, World!');
  });

  test('formatDate formats correctly', () => {
    const d = new Date('2024-06-15T12:00:00Z');
    expect(formatDate(d)).toBe('2024-06-15');
  });
});
