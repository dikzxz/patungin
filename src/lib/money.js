export function parseRupiahInput(value) {
  const digits = String(value ?? '').replaceAll('.', '').trim()
  if (!/^\d+$/.test(digits)) return null
  const amount = Number(digits)
  return Number.isSafeInteger(amount) ? amount : null
}

export function formatRupiah(amount) {
  return `Rp ${Math.trunc(amount).toLocaleString('id-ID')}`
}

export function splitEqual(amount, memberIds) {
  if (!Number.isSafeInteger(amount) || amount < 0 || memberIds.length === 0) return {}
  const base = Math.floor(amount / memberIds.length)
  const remainder = amount % memberIds.length
  return Object.fromEntries(memberIds.map((id, index) => [id, base + (index < remainder ? 1 : 0)]))
}
