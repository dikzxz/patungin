export const STORAGE_KEY = 'patungin:v1'

export function readEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return { ok: true, events: [] }
    const data = JSON.parse(raw)
    if (!Array.isArray(data) || data.some((event) => !event || typeof event.id !== 'string' || !Array.isArray(event.members) || !Array.isArray(event.expenses))) {
      return { ok: false, events: [], error: 'Data penyimpanan rusak. Jangan hapus atau timpa data otomatis. Unduh/cadangkan data browser, lalu kosongkan data situs Patungin untuk mulai lagi.' }
    }
    return { ok: true, events: data }
  } catch {
    return { ok: false, events: [], error: 'Data tidak bisa dibaca. Periksa izin penyimpanan browser atau cadangkan lalu kosongkan data situs Patungin.' }
  }
}

export function writeEvents(events) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
    return { ok: true }
  } catch {
    return { ok: false, error: 'Data gagal disimpan. Periksa ruang penyimpanan dan izin browser, lalu coba lagi.' }
  }
}
