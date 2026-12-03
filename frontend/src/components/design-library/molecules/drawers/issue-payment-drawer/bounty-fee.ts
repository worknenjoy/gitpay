/**
 * Fee for a bounty paid now. Matches the backend (Plan.calcFinalPrice for 'open source'
 * and Wallet.spendBalance): 8%, no fee from 5000 USD.
 * Every issue uses the open source plan for now, private ones included.
 */
export const BOUNTY_PLAN = 'open source'

export const bountyFeePercentage = (price: number): number => (price >= 5000 ? 0 : 8)

export const bountyTotal = (price: number): number => {
  if (!price || price < 0) return 0
  return Math.round(price * (1 + bountyFeePercentage(price) / 100) * 100) / 100
}
