import { describe, expect, it } from 'vitest'
import { formatRupiah, parseRupiahInput, splitEqual } from './money.js'

describe('money helpers', () => {
  it('splits remainder in input order and preserves the full amount', () => {
    const result = splitEqual(100000, ['a', 'b', 'c'])
    expect(result).toEqual({ a: 33334, b: 33333, c: 33333 })
    expect(Object.values(result).reduce((sum, value) => sum + value, 0)).toBe(100000)
  })
  it('parses dotted integer input and formats Indonesian rupiah', () => {
    expect(parseRupiahInput('1.000.000')).toBe(1000000)
    expect(parseRupiahInput('10,5')).toBe(null)
    expect(formatRupiah(125000)).toBe('Rp 125.000')
  })
})
