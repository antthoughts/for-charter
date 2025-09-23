// Import reward threshold constants and logging utility
import { REWARD_LIMITS } from '../constants';
import logger from './logger';

/**
 * Calculates reward points based on transaction amount
 * @param {number} amount - The transaction amount
 * @returns {number} The calculated reward points
 */
export const calcRewardPoints = (amount) => {
  logger.info(`Calculating rewards for amount: ${amount}`);
  const roundedAmount = Math.floor(amount);
  
  let points = 0;
  
  // Calculate 2x points for amounts over RANGE2_MIN threshold
  // plus 1x points for amounts between RANGE1_MIN and RANGE2_MIN
  if (roundedAmount > REWARD_LIMITS.RANGE2_MIN) {
    points += 2 * (roundedAmount - REWARD_LIMITS.RANGE2_MIN);
    points += 1 * (REWARD_LIMITS.RANGE2_MIN - REWARD_LIMITS.RANGE1_MIN);
  }
  else if (roundedAmount > REWARD_LIMITS.RANGE1_MIN) {
    points += 1 * (roundedAmount - REWARD_LIMITS.RANGE1_MIN);
  }
  logger.info(`Calculated points: ${points}`);
  return points;
};