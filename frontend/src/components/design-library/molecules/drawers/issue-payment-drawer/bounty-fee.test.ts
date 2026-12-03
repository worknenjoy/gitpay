import { bountyFeePercentage, bountyTotal } from './bounty-fee'

describe('bounty fee', () => {
  it('charges 8% below 5000 and nothing from 5000', () => {
    expect(bountyFeePercentage(50)).toBe(8)
    expect(bountyFeePercentage(4999.99)).toBe(8)
    expect(bountyFeePercentage(5000)).toBe(0)
  })

  it('keeps the cents', () => {
    expect(bountyTotal(50)).toBe(54)
    expect(bountyTotal(46.3)).toBe(50) // 46.30 * 1.08 = 50.004
    expect(bountyTotal(10.5)).toBe(11.34)
    expect(bountyTotal(3.7)).toBe(4)
  })

  it('is the amount itself from 5000', () => {
    expect(bountyTotal(5000)).toBe(5000)
  })

  it('is 0 without an amount', () => {
    expect(bountyTotal(0)).toBe(0)
    expect(bountyTotal(NaN)).toBe(0)
  })
})
