import { describe, expect, it } from 'vitest';
import { renewalState } from './renewal.ts';

const now = new Date('2027-01-01T12:00:00Z');
const inDays = (d: number): Date => new Date(now.getTime() + d * 86_400_000);

describe('renewalState', () => {
  it('reports an expired certificate, even by one second', () => {
    expect(renewalState(new Date(now.getTime() - 1000), now)).toEqual({ kind: 'expired' });
    expect(renewalState(inDays(-400), now)).toEqual({ kind: 'expired' });
  });

  it('offers renewal from 30 days before expiry', () => {
    expect(renewalState(now, now)).toEqual({ kind: 'expiring', days: 0 });
    expect(renewalState(inDays(0.5), now)).toEqual({ kind: 'expiring', days: 0 });
    expect(renewalState(inDays(1), now)).toEqual({ kind: 'expiring', days: 1 });
    expect(renewalState(inDays(30), now)).toEqual({ kind: 'expiring', days: 30 });
  });

  it('stays quiet when there is plenty of time or the date is unreadable', () => {
    expect(renewalState(inDays(31), now)).toEqual({ kind: 'none' });
    expect(renewalState(inDays(700), now)).toEqual({ kind: 'none' });
    expect(renewalState(new Date(Number.NaN), now)).toEqual({ kind: 'none' });
  });
});
