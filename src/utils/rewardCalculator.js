import { REWARD_LIMITS } from '../constants';
import logger from './logger';

export const calcRewardPoints = (amount) => {
  logger.info(`Calculating rewards for amount: ${amount}`);
  const roundedAmount = Math.floor(amount);
  
  let points = 0;
  
  if (roundedAmount > REWARD_LIMITS.RANGE2_MIN) {
    points += 2 * (roundedAmount - REWARD_LIMITS.RANGE2_MIN);
    points += 1 * (REWARD_LIMITS.RANGE2_MIN - REWARD_LIMITS.RANGE1_MIN);
  } else if (roundedAmount > REWARD_LIMITS.RANGE1_MIN) {
    points += 1 * (roundedAmount - REWARD_LIMITS.RANGE1_MIN);
  }

  logger.info(`Calculated points: ${points}`);
  return points;
};