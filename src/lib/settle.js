import { splitEqual, formatRupiah } from './money.js'

export function computeBalances(event) {
  const balances = Object.fromEntries(event.members.map((member) => [member.id, 0]))
  for (const expense of event.expenses) {
    balances[expense.paidBy] = (balances[expense.paidBy] ?? 0) + expense.amount
    const shares = splitEqual(expense.amount, expense.splitAmong)
    for (const [memberId, share] of Object.entries(shares)) balances[memberId] = (balances[memberId] ?? 0) - share
  }
  return balances
}

export function simplifyDebts(balances) {
  const debtors = Object.entries(balances).filter(([, amount]) => amount < 0).map(([id, amount]) => ({ id, amount: -amount }))
  const creditors = Object.entries(balances).filter(([, amount]) => amount > 0).map(([id, amount]) => ({ id, amount }))
  const transfers = []
  while (debtors.some((person) => person.amount > 0) && creditors.some((person) => person.amount > 0)) {
    const debtor = debtors.filter((p) => p.amount > 0).sort((a, b) => b.amount - a.amount)[0]
    const creditor = creditors.filter((p) => p.amount > 0).sort((a, b) => b.amount - a.amount)[0]
    const amount = Math.min(debtor.amount, creditor.amount)
    transfers.push({ from: debtor.id, to: creditor.id, amount })
    debtor.amount -= amount
    creditor.amount -= amount
  }
  return transfers
}

export function buildSummaryText(event, transfers) {
  const lines = [`🧾 ${event.name}`, `Total: ${formatRupiah(event.expenses.reduce((sum, expense) => sum + expense.amount, 0))}`, '']
  if (!transfers.length) return [...lines, 'Semua sudah lunas!'].join('\n')
  const names = Object.fromEntries(event.members.map((member) => [member.id, member.name]))
  lines.push('Transfer:')
  for (const transfer of transfers) lines.push(`• ${names[transfer.from]} bayar ${formatRupiah(transfer.amount)} ke ${names[transfer.to]}`)
  return lines.join('\n')
}
