export const MOBILE_ACCESS = Object.freeze({
  status: 'unavailable',
  url: null,
  note: 'Akses dilakukan melalui aplikasi EduTrack Mobile.',
  availability: 'Tautan aplikasi belum tersedia di halaman ini.',
})

function normalizeHref(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed || null
}

export function buildAcademicPortal(url) {
  const href = normalizeHref(url)
  return Object.freeze({
    id: 'akademik',
    number: '02',
    label: 'Portal Akademik',
    roles: ['Mahasiswa', 'Dosen', 'Orang Tua'],
    roleKeys: ['mahasiswa', 'dosen', 'orangtua'],
    kind: 'mobile',
    href,
    action: href ? 'Buka aplikasi mobile' : null,
    note: MOBILE_ACCESS.note,
    availability: href ? null : MOBILE_ACCESS.availability,
  })
}

export const ADMIN_PORTAL = Object.freeze({
  id: 'administrasi',
  number: '01',
  label: 'Portal Administrasi',
  roles: ['Admin', 'Kaprodi'],
  roleKeys: ['admin', 'kaprodi'],
  kind: 'web',
  href: '/login',
  action: 'Masuk ke portal admin',
  note: null,
  availability: null,
})

export const ACADEMIC_PORTAL = buildAcademicPortal(MOBILE_ACCESS.url)

export const PORTALS = Object.freeze([ADMIN_PORTAL, ACADEMIC_PORTAL])

export function portalForRole(role) {
  return PORTALS.find((portal) => portal.roleKeys.includes(role)) || null
}
