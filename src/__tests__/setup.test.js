import { describe, it, expect } from 'vitest';
import { getSecureRandomInt } from '../utils/security.js';

describe('Utilitaires sécurité', () => {
  it('génère un entier dans les bornes', () => {
    const value = getSecureRandomInt(10);
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThan(10);
  });

  it('rejette une borne invalide', () => {
    expect(() => getSecureRandomInt(0)).toThrow(RangeError);
  });
});