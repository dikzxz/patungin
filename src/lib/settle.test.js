import { describe, expect, it } from 'vitest'
import { computeBalances, simplifyDebts } from './settle.js'

const member = id => ({ id, name: id.toUpperCase() })
const eventWith = (ids, expenses) => ({ members: ids.map(member), expenses })
const expense = (paidBy, amount, splitAmong, id = `${paidBy}-${amount}`) => ({ id, paidBy, amount, splitAmong })

describe('settlement helpers', () => {
  it('balances sum to zero with remainder split', () => {
    const balances = computeBalances(eventWith(['a','b','c'], [expense('a', 100000, ['a','b','c'])]))
    expect(balances).toEqual({ a: 66666, b: -33333, c: -33333 })
    expect(Object.values(balances).reduce((sum, amount) => sum + amount, 0)).toBe(0)
  })
  it('collapses a debt chain so A pays C', () => {
    const transfers = simplifyDebts({ A: -100, B: 0, C: 100 })
    expect(transfers).toEqual([{ from: 'A', to: 'C', amount: 100 }])
  })
  it('returns no transfers when everyone is settled', () => {
    expect(simplifyDebts({ a: 0, b: 0 })).toEqual([])
  })
  it('handles a single member paying for everyone', () => {
    const balances = computeBalances(eventWith(['a','b','c'], [expense('a', 900, ['a','b','c'])]))
    expect(balances).toEqual({ a: 600, b: -300, c: -300 })
    expect(simplifyDebts(balances)).toHaveLength(2)
  })
  it('settles a case with many creditors and debtors', () => {
    const balances = { a: 70, b: 50, c: -20, d: -30, e: -40, f: -30 }
    const transfers = simplifyDebts(balances)
    expect(transfers.length).toBeGreaterThan(2)
    expect(transfers.reduce((sum, item) => sum + item.amount, 0)).toBe(120)
    const paid = Object.fromEntries(Object.keys(balances).map(id => [id, 0]))
    transfers.forEach(t => { paid[t.from] -= t.amount; paid[t.to] += t.amount })
    expect(paid).toEqual(balances)
  })
})
