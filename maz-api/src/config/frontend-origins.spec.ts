import { parseFrontendOrigins } from './frontend-origins';

describe('parseFrontendOrigins', () => {
  it('parses and deduplicates explicit HTTP(S) origins', () => {
    expect(
      parseFrontendOrigins(' http://localhost:5173,https://example.test,http://localhost:5173 '),
    ).toEqual(['http://localhost:5173', 'https://example.test']);
  });

  it.each(['', '*', 'https://valid.test/path', 'ftp://example.test', 'not-an-origin'])(
    'rejects invalid origin configuration: %s',
    (value) => {
      expect(() => parseFrontendOrigins(value)).toThrow();
    },
  );
});
