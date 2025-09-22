import { calcRewardPoints } from '../utils/rewardCalculator';

describe('calcRewardPoints', () => {
  // Positive test cases
  test('calculates correct points for amount above $100', () => {
    expect(calcRewardPoints(120)).toBe(90);
  });

  test('calculates correct points for amount between $50-$100', () => {
    expect(calcRewardPoints(75)).toBe(25);
  });

  test('handles fractional amounts correctly', () => {
    expect(calcRewardPoints(120.99)).toBe(90);
  });

  // Negative test cases
  test('returns 0 for amount below $50', () => {
    expect(calcRewardPoints(49.99)).toBe(0);
  });

  test('returns 0 for negative amounts', () => {
    expect(calcRewardPoints(-10)).toBe(0);
  });

  test('returns 0 for zero amount', () => {
    expect(calcRewardPoints(0)).toBe(0);
  });
});