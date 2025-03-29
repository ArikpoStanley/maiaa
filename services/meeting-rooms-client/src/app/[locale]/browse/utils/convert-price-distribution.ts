import { PriceDistribution } from '@/data/schemas/price-distribution';
import { NUMBER_OF_BARS_DESKTOP, NUMBER_OF_BARS_MOBILE } from '../constants/price-ranges';

/**
 * Converts a 70-bar price distribution to a 50-bar distribution for mobile
 * by combining meeting room counts from multiple bars
 * 
 * @param priceDistribution The original price distribution (usually 70 bars)
 * @returns A condensed price distribution (50 bars) for mobile
 */
export const convertPriceDistributionForMobile = (
  priceDistribution: PriceDistribution[]
): PriceDistribution[] => {
  // Only convert if we have the expected desktop number of bars (70)
  if (priceDistribution.length !== NUMBER_OF_BARS_DESKTOP) {
    return priceDistribution;
  }

  const mobileDistribution: PriceDistribution[] = [];
  
  // Create 50 bars for mobile from the 70 desktop bars
  for (let i = 0; i < NUMBER_OF_BARS_MOBILE; i++) {
    // Map each mobile bar index to corresponding desktop bars
    const startIdx = Math.floor(i * (NUMBER_OF_BARS_DESKTOP / NUMBER_OF_BARS_MOBILE));
    const endIdx = Math.floor((i + 1) * (NUMBER_OF_BARS_DESKTOP / NUMBER_OF_BARS_MOBILE)) - 1;
    
    // Combine meeting room counts from the corresponding desktop bars
    let totalCount = 0;
    for (let j = startIdx; j <= endIdx; j++) {
      totalCount += priceDistribution[j].meeting_room_count;
    }
    
    // Create a new mobile distribution item with just the count
    mobileDistribution.push({
      meeting_room_count: totalCount,
      price_bucket: '' // This field is required by the type but not actually used
    });
  }
  
  return mobileDistribution;
}; 