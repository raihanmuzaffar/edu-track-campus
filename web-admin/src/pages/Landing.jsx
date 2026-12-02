import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import campusHero from '../assets/campus-hero.jpg'
import campusLife from '../assets/campus-life.jpg'
import { PORTALS } from './landingAccess'
import './Landing.css'

const NAV_ITEMS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Alur Sistem', href: '#alur' },
  { label: 'FAQ', href: '#faq' },
]

const PRINCIPLES = [
  {
    title: 'Satu sumber data',
    text: 'Data mahasiswa, kelas, nilai, dan kehadiran dibaca dari sistem yang sama.',
  },
  {
    title: 'Akses sesuai peran',
    text: 'Setiap pengguna hanya melihat data dan menu yang menjadi haknya.',
  },
  {
    title: 'Web dan mobile',
    text: 'Admin dan Kaprodi di web admin. Dosen, mahasiswa, dan orang tua di aplikasi mobile.',
  },
  {
    title: 'Jejak yang dapat ditelusuri',
    text: 'Dokumen dan riwayat akademik tersimpan untuk ditinjau kembali.',
  },
]

const SUMMARY = [
  { value: '5', label: 'Peran pengguna', detail: 'Admin, Kaprodi, dosen, mahasiswa, orang tua.' },
  { value: '2', label: 'Platform akses', detail: 'Web admin dan aplikasi mobile.' },
  { value: '1', label: 'Sumber data', detail: 'Data akademik dibaca dari satu sistem.' },
  { value: '15', label: 'Menit sesi QR', detail: 'Masa aktif sesi presensi QR.' },
]

const FEATURES = [
  {
    number: '02',
    title: 'Data akademik',
    text: 'Mahasiswa, dosen, kelas, dan program studi dalam satu catatan.',
    roles: 'Admin, Kaprodi',
  },
  {
    number: '03',
    title: 'KRS dan jadwal',
    text: 'Paket semester, jadwal kuliah, dan ruang belajar yang tersusun.',
    roles: 'Admin, Kaprodi, Dosen',
  },
  {
    number: '04',
    title: 'Kehadiran dan QR',
    text: 'Sesi presensi QR berdurasi terbatas dan rekap kehadiran per kelas.',
    roles: 'Dosen, Mahasiswa',
  },
  {
    number: '05',
    title: 'UKT dan tunggakan',
    text: 'Tagihan, pembayaran, dan status tunggakan mahasiswa.',
    roles: 'Admin, Kaprodi, Mahasiswa, Orang tua',
  },
  {
    number: '06',
    title: 'Dokumen akademik',
    text: 'KRS, KHS, surat peringatan, dan riwayat kasus akademik.',
    roles: 'Admin, Kaprodi',
  },
  {
    number: '07',
    title: 'Portal orang tua',
    text: 'Nilai, kehadiran, jadwal, dan ringkasan perkembangan anak.',
    roles: 'Orang tua',
  },
]

const SUPPORTING = [
  {
    title: 'Pengumuman dan notifikasi',
    text: 'Informasi akademik dengan kategori dan masa aktif yang jelas.',
  },
  {
    title: 'Laporan dan ekspor',
    text: 'Rekap akademik untuk pimpinan program studi, siap diekspor ke CSV.',
  },
  {
    title: 'Kalender akademik',
    text: 'Acuan periode dan kegiatan akademik dalam satu tampilan.',
  },
]

const WORKFLOW = [
  {
    number: '01',
    title: 'Data disiapkan',
    text: 'Admin menyiapkan pengguna, mata kuliah, kelas, paket semester, dan jadwal.',
  },
  {
    number: '02',
    title: 'Kelas berjalan',
    text: 'Dosen mengelola kehadiran, sesi QR, dan nilai dari aplikasi mobile.',
  },
  {
    number: '03',
    title: 'Hasil diterbitkan',
    text: 'KHS, dokumen, dan pengumuman dipublikasikan untuk mahasiswa dan orang tua.',
  },
  {
    number: '04',
    title: 'Pimpinan meninjau',
    text: 'Kaprodi memantau rekap program studi, menindaklanjuti kasus, dan mengekspor laporan.',
  },
]

const ROLES = [
  {
    number: '01',
    name: 'Admin',
    platform: 'Web admin',
    text: 'Data master, pengguna, mata kuliah, paket semester, pengumuman, dan laporan.',
  },
  {
    number: '02',
    name: 'Kaprodi',
    platform: 'Web admin',
    text: 'Pemantauan program studi, KRS, KHS, kasus akademik, dan rekap laporan.',
  },
  {
    number: '03',
    name: 'Dosen',
    platform: 'Aplikasi mobile',
    text: 'Kelas, presensi QR, dan nilai mahasiswa.',
  },
  {
    number: '04',
    name: 'Mahasiswa',
    platform: 'Aplikasi mobile',
    text: 'KRS, jadwal, kehadiran, nilai, KHS, UKT, dan transkrip.',
  },
  {
    number: '05',
    name: 'Orang tua',
    platform: 'Aplikasi mobile',
    text: 'Nilai, kehadiran, jadwal, dan ringkasan perkembangan anak.',
  },
]

const FAQ = [
  {
    q: 'Siapa yang dapat masuk melalui web admin?',
    a: 'Akun Admin dan Kaprodi. Dosen, mahasiswa, dan orang tua menggunakan aplikasi mobile.',
  },
  {
    q: 'Bagaimana presensi QR bekerja?',
    a: 'Dosen membuka sesi QR untuk kelas. Sesi aktif selama 15 menit dan mahasiswa mencatat kehadiran dengan memindai QR dari aplikasi mobile.',
  },
  {
    q: 'Apakah nilai dan kehadiran saling terhubung?',
    a: 'Ya. Keduanya terhubung ke data mahasiswa, kelas, dan semester yang sama, sehingga rekap dapat ditinjau per periode.',
  },
  {
    q: 'Apakah laporan dapat diekspor?',
    a: 'Ya. Laporan rekapitulasi dapat diekspor ke format CSV untuk kebutuhan administrasi program studi.',
  },
  {
    q: 'Bagaimana akun orang tua dihubungkan?',
    a: 'Admin menghubungkan akun orang tua dengan data mahasiswa. Setelah terhubung, orang tua melihat nilai, kehadiran, jadwal, dan ringkasan anaknya.',
  },
  {
    q: 'Apa yang dilakukan jika lupa akun?',
    a: 'Hubungi Admin kampus untuk memulihkan akses akun Anda.',
  },
]

function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`lp-reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

function Wordmark({ light = false }) {
  return (
    <span className={`lp-wordmark${light ? ' lp-wordmark--light' : ''}`}>
      <span className="lp-wordmark__mark" aria-hidden="true">E</span>
      <span className="lp-wordmark__text">
        <strong>EduTrack</strong>
        <small>Campus</small>
      </span>
    </span>
  )
}

function Arrow() {
  return (
    <svg className="lp-arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SectionLabel({ number, children }) {
  return (
    <p className="lp-label">
      <span className="lp-label__number">{number}</span>
      <span className="lp-label__line" aria-hidden="true" />
      {children}
    </p>
  )
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [portalOpen, setPortalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)
  const burgerRef = useRef(null)
  const portalRef = useRef(null)
  const portalCloseRef = useRef(null)
  const portalTriggerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    navRef.current?.querySelector('a')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (!portalOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    portalCloseRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [portalOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    if (menuOpen) burgerRef.current?.focus()
  }

  const openPortal = (event) => {
    portalTriggerRef.current = event?.currentTarget ?? null
    setMenuOpen(false)
    setPortalOpen(true)
  }

  const closePortal = () => {
    setPortalOpen(false)
    const trigger = portalTriggerRef.current
    window.requestAnimationFrame(() => {
      if (trigger?.isConnected && trigger.offsetParent !== null) {
        trigger.focus()
      } else {
        burgerRef.current?.focus()
      }
    })
  }

  const handlePortalKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closePortal()
      return
    }
    if (event.key !== 'Tab') return

    const focusable = portalRef.current?.querySelectorAll('a[href], button:not([disabled])')
    if (!focusable?.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const handlePortalBackdrop = (event) => {
    if (event.target === event.currentTarget) closePortal()
  }

  return (
    <div className="lp" id="beranda">
      <a className="lp-skip" href="#konten">Lewati ke konten utama</a>

      <div className="lp-topbar">
        <div className="lp-shell lp-topbar__inner">
          <p>Sistem Informasi Akademik Terpadu</p>
          <p className="lp-topbar__access">
            <span>Akses web admin dan aplikasi mobile</span>
            <button type="button" className="lp-topbar__login" aria-haspopup="dialog" onClick={openPortal}>
              Masuk
            </button>
          </p>
        </div>
      </div>

      <header className={`lp-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="lp-shell lp-header__inner">
          <a className="lp-brand" href="#beranda" aria-label="EduTrack Campus, beranda">
            <Wordmark />
          </a>

          <nav
            ref={navRef}
            className={`lp-nav${menuOpen ? ' is-open' : ''}`}
            id="lp-site-nav"
            aria-label="Navigasi utama"
          >
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <button type="button" className="lp-nav__mobile-login" aria-haspopup="dialog" onClick={openPortal}>
              Masuk ke EduTrack
            </button>
          </nav>

          <div className="lp-header__actions">
            <button type="button" className="lp-button lp-button--small" aria-haspopup="dialog" onClick={openPortal}>
              Masuk
            </button>
            <button
              ref={burgerRef}
              type="button"
              className={`lp-burger${menuOpen ? ' is-open' : ''}`}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              aria-controls="lp-site-nav"
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="konten">
        <section className="lp-hero" aria-labelledby="hero-title">
          <div className="lp-shell lp-hero__grid">
            <div className="lp-hero__copy">
              <SectionLabel number="01">Sistem Informasi Akademik</SectionLabel>
              <h1 id="hero-title" className="lp-hero__title">
                Seluruh urusan akademik,
                <em>dalam satu catatan yang utuh.</em>
              </h1>
              <p className="lp-hero__lead">
                EduTrack menyatukan data mahasiswa, jadwal, presensi, nilai, KHS, dan UKT
                dalam satu alur kerja. Admin dan Kaprodi mengelola dari web admin; dosen,
                mahasiswa, dan orang tua memantau dari aplikasi mobile.
              </p>
              <div className="lp-hero__actions">
                <button type="button" className="lp-button" aria-haspopup="dialog" onClick={openPortal}>
                  Masuk ke EduTrack
                  <Arrow />
                </button>
                <a className="lp-text-link" href="#fitur">
                  Jelajahi Fitur
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="lp-hero__note">
                Web admin hanya untuk Admin dan Kaprodi. Akun dosen, mahasiswa, dan orang tua
                digunakan pada aplikasi mobile.
              </p>
            </div>

            <figure className="lp-hero__figure">
              <div className="lp-hero__media">
                <img
                  src={campusHero}
                  alt="Gedung kampus klasik dengan halaman rumput dan pepohonan"
                  width="1800"
                  height="1179"
                  fetchPriority="high"
                />
              </div>
              <figcaption>
                <span>EduTrack Campus</span>
                <span>Kampus, data, dan keputusan dalam satu pandangan.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="lp-about" id="tentang" aria-labelledby="tentang-title">
          <div className="lp-shell lp-about__grid">
            <Reveal as="figure" className="lp-about__figure">
              <img
                src={campusLife}
                alt="Mahasiswa berdiskusi di perpustakaan kampus"
                width="1200"
                height="800"
                loading="lazy"
              />
              <figcaption>Ruang belajar, data, dan keputusan yang saling terhubung.</figcaption>
            </Reveal>

            <Reveal className="lp-about__copy" delay={80}>
              <SectionLabel number="02">Tentang EduTrack</SectionLabel>
              <h2 id="tentang-title" className="lp-section-title">
                Dibangun untuk alur akademik yang utuh.
              </h2>
              <div className="lp-about__body">
                <p>
                  EduTrack adalah sistem informasi akademik terpadu untuk perguruan tinggi.
                  Data mahasiswa, dosen, kelas, jadwal, kehadiran, nilai, dan UKT dicatat
                  pada sumber yang sama.
                </p>
                <p>
                  Admin dan Kaprodi bekerja dari web admin. Dosen, mahasiswa, dan orang tua
                  mengakses informasi melalui aplikasi mobile, dengan hak akses yang berbeda
                  sesuai peran.
                </p>
              </div>

              <ul className="lp-principles">
                {PRINCIPLES.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="lp-summary" aria-labelledby="ringkasan-title">
          <div className="lp-shell lp-summary__grid">
            <Reveal className="lp-summary__intro">
              <div>
                <SectionLabel number="03">Ringkasan</SectionLabel>
                <h2 id="ringkasan-title" className="lp-summary__title">
                  Ukuran yang bisa dipertanggungjawabkan.
                </h2>
              </div>
              <p>
                Tidak ada angka pengguna atau klaim pertumbuhan. Yang ditampilkan adalah
                susunan sistem yang benar-benar dipakai.
              </p>
            </Reveal>

            <dl className="lp-summary__stats">
              {SUMMARY.map((stat, index) => (
                <Reveal as="div" className="lp-stat" delay={index * 70} key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>
                    <strong>{stat.label}</strong>
                    <span>{stat.detail}</span>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="lp-features" id="fitur" aria-labelledby="fitur-title">
          <div className="lp-shell">
            <Reveal className="lp-section-head lp-section-head--split">
              <div>
                <SectionLabel number="04">Fitur</SectionLabel>
                <h2 id="fitur-title" className="lp-section-title">
                  Yang dikerjakan kampus,
                  <em>setiap hari.</em>
                </h2>
              </div>
              <p className="lp-section-head__intro">
                Fitur disusun mengikuti pekerjaan akademik nyata, dari data master hingga
                keputusan program studi.
              </p>
            </Reveal>

            <div className="lp-features__grid">
              <Reveal as="article" className="lp-feature-lead">
                <span className="lp-feature-lead__number">01</span>
                <p className="lp-feature-lead__kicker">Nilai dan hasil studi</p>
                <h3>Nilai yang tercatat, hasil studi yang dapat diterbitkan.</h3>
                <p>
                  Dosen mengisi nilai per mata kuliah. KHS dan transkrip disusun dari data
                  yang sama, lalu dipublikasikan sesuai kewenangan program studi.
                </p>
                <ul className="lp-feature-lead__meta">
                  <li>Nilai, KHS, transkrip</li>
                  <li>Dosen, Kaprodi, Mahasiswa</li>
                  <li>Publikasi terkendali</li>
                </ul>
              </Reveal>

              <ul className="lp-feature-index">
                {FEATURES.map((feature, index) => (
                  <Reveal as="li" className="lp-feature-row" delay={index * 50} key={feature.title}>
                    <span className="lp-feature-row__number">{feature.number}</span>
                    <div>
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </div>
                    <span className="lp-feature-row__roles">{feature.roles}</span>
                  </Reveal>
                ))}
              </ul>
            </div>

            <ul className="lp-supporting">
              {SUPPORTING.map((item, index) => (
                <Reveal as="li" className="lp-supporting__item" delay={index * 70} key={item.title}>
                  <span aria-hidden="true">+</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="lp-workflow" id="alur" aria-labelledby="alur-title">
          <div className="lp-shell lp-workflow__grid">
            <Reveal className="lp-workflow__intro">
              <SectionLabel number="05">Alur Sistem</SectionLabel>
              <h2 id="alur-title" className="lp-section-title">
                Dari data master
                <em>ke keputusan akademik.</em>
              </h2>
              <p>
                Empat langkah yang menghubungkan pekerjaan admin, dosen, mahasiswa, dan
                pimpinan program studi.
              </p>
            </Reveal>

            <ol className="lp-steps">
              {WORKFLOW.map((step, index) => (
                <Reveal as="li" className="lp-step" delay={index * 80} key={step.title}>
                  <span className="lp-step__number">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="lp-roles" id="peran" aria-labelledby="peran-title">
          <div className="lp-shell">
            <Reveal className="lp-section-head lp-section-head--split">
              <div>
                <SectionLabel number="06">Akses Pengguna</SectionLabel>
                <h2 id="peran-title" className="lp-section-title">
                  Satu sistem,
                  <em>lima peran.</em>
                </h2>
              </div>
              <p className="lp-section-head__intro">
                Hak akses mengikuti pekerjaan masing-masing. Web admin untuk Admin dan
                Kaprodi; aplikasi mobile untuk Dosen, Mahasiswa, dan Orang Tua.
              </p>
            </Reveal>

            <ul className="lp-role-list">
              {ROLES.map((role, index) => (
                <Reveal as="li" className="lp-role" delay={index * 45} key={role.name}>
                  <span className="lp-role__number">{role.number}</span>
                  <h3>{role.name}</h3>
                  <span className="lp-role__platform">{role.platform}</span>
                  <p>{role.text}</p>
                </Reveal>
              ))}
            </ul>

            <div className="lp-roles__footer">
              <Link className="lp-button" to="/login">
                Masuk ke web admin
                <Arrow />
              </Link>
              <p>
                Dosen, mahasiswa, dan orang tua melanjutkan akses melalui aplikasi mobile.
              </p>
            </div>
          </div>
        </section>

        <section className="lp-faq" id="faq" aria-labelledby="faq-title">
          <div className="lp-shell lp-faq__grid">
            <Reveal className="lp-faq__intro">
              <SectionLabel number="07">Pertanyaan Umum</SectionLabel>
              <h2 id="faq-title" className="lp-section-title">
                Sebelum masuk,
                <em>baca ini dulu.</em>
              </h2>
              <p>
                Belum menemukan jawaban yang Anda cari? Hubungi Admin kampus untuk bantuan
                akun dan akses.
              </p>
            </Reveal>

            <Reveal className="lp-faq__list" delay={80}>
              {FAQ.map((item, index) => {
                const isOpen = openFaq === index
                return (
                  <div className={`lp-faq__item${isOpen ? ' is-open' : ''}`} key={item.q}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        id={`faq-button-${index}`}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span>{item.q}</span>
                        <span className="lp-faq__icon" aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      className="lp-faq__panel"
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      aria-hidden={!isOpen}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                )
              })}
            </Reveal>
          </div>
        </section>

        <section className="lp-cta" aria-labelledby="cta-title">
          <div className="lp-shell lp-cta__inner">
            <div>
              <SectionLabel number="08">Akses Sistem</SectionLabel>
              <h2 id="cta-title" className="lp-cta__title">
                Mulai dari satu pintu masuk yang sama.
              </h2>
              <p>
                Gunakan akun Admin atau Kaprodi untuk membuka web admin. Dosen, mahasiswa,
                dan orang tua melanjutkan akses melalui aplikasi mobile.
              </p>
            </div>
            <div className="lp-cta__action">
              <button type="button" className="lp-button lp-button--light" aria-haspopup="dialog" onClick={openPortal}>
                Masuk ke EduTrack
                <Arrow />
              </button>
              <a className="lp-cta__secondary" href="#alur">Lihat alur sistem</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-shell lp-footer__top">
          <div className="lp-footer__brand">
            <a className="lp-brand" href="#beranda" aria-label="EduTrack Campus, kembali ke atas">
              <Wordmark light />
            </a>
            <p>
              Sistem informasi akademik terpadu untuk pengelolaan data, proses belajar, dan
              keputusan akademik kampus.
            </p>
            <p className="lp-footer__credit">Foto kampus: Unsplash.</p>
          </div>

          <nav className="lp-footer__nav" aria-label="Navigasi footer">
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href}>{item.label}</a>
            ))}
            <a href="#peran">Peran pengguna</a>
          </nav>

          <div className="lp-footer__access">
            <p className="lp-footer__heading">Akses</p>
            <p>Web admin: Admin dan Kaprodi</p>
            <p>Aplikasi mobile: Dosen, Mahasiswa, Orang Tua</p>
            <button type="button" className="lp-footer__login" aria-haspopup="dialog" onClick={openPortal}>
              Masuk ke EduTrack
            </button>
          </div>
        </div>

        <div className="lp-shell lp-footer__bottom">
          <p>EduTrack Campus. Sistem Informasi Akademik Terpadu.</p>
          <p>© {new Date().getFullYear()} EduTrack Campus. Hak cipta dilindungi.</p>
        </div>
      </footer>

      {portalOpen && (
        <div className="lp-portal" onClick={handlePortalBackdrop}>
          <div
            ref={portalRef}
            className="lp-portal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portal-title"
            aria-describedby="portal-desc"
            onKeyDown={handlePortalKeyDown}
          >
            <div className="lp-portal__head">
              <div>
                <p className="lp-label">Akses EduTrack</p>
                <h2 id="portal-title" className="lp-portal__title">Masuk ke EduTrack</h2>
                <p id="portal-desc" className="lp-portal__desc">
                  Pilih portal sesuai peran Anda.
                </p>
              </div>
              <button
                ref={portalCloseRef}
                type="button"
                className="lp-portal__close"
                onClick={closePortal}
                aria-label="Tutup pilihan portal"
              >
                Tutup
              </button>
            </div>

            <div className="lp-portal__rows">
              {PORTALS.map((portal) => (
                <div className={`lp-portal__row lp-portal__row--${portal.id}`} key={portal.id}>
                  <span className="lp-portal__number">{portal.number}</span>
                  <div>
                    <h3 className="lp-portal__name">{portal.label}</h3>
                    <p className="lp-portal__roles">{portal.roles.join(' · ')}</p>
                    {portal.href ? (
                      portal.kind === 'web' ? (
                        <Link className="lp-portal__action" to={portal.href}>
                          {portal.action}
                          <Arrow />
                        </Link>
                      ) : (
                        <a className="lp-portal__action" href={portal.href}>
                          {portal.action}
                          <Arrow />
                        </a>
                      )
                    ) : (
                      <div className="lp-portal__mobile">
                        <p>{portal.note}</p>
                        {portal.availability && (
                          <p className="lp-portal__availability">{portal.availability}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
