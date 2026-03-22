export function calculateOverallRating(
  pricing: number,
  vibes: number,
  coffeeQuality: number
): number {
  const average = (pricing + vibes + coffeeQuality) / 3;
  return Math.round(average * 10) / 10;
}
