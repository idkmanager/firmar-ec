/**
 * TRUST_PROXY parsing. Fastify 5.12 made a numeric `trustProxy` trust no proxy
 * at all (hop-count spoofing fix), so a hop count would silently put every
 * client behind the edge into one rate-limit bucket. It must fail at startup.
 */
import { describe, expect, test } from 'vitest';
import { parseTrustProxy } from '../src/server.js';

describe('parseTrustProxy', () => {
  test('false, empty and true keep their meaning', () => {
    expect(parseTrustProxy('false')).toBe(false);
    expect(parseTrustProxy('  ')).toBe(false);
    expect(parseTrustProxy('true')).toBe(true);
  });

  test('a CIDR/IP list is passed through trimmed', () => {
    expect(parseTrustProxy('10.0.0.0/8, 172.16.0.1')).toEqual(['10.0.0.0/8', '172.16.0.1']);
  });

  test('a hop count is rejected instead of silently trusting nobody', () => {
    expect(() => parseTrustProxy('1')).toThrow(/hop counts are not supported/);
    expect(() => parseTrustProxy('0')).toThrow(/hop counts are not supported/);
  });
});
