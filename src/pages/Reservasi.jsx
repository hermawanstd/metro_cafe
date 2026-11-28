import { useRef, useState } from 'react'
import Icon from '../components/Icon'
import {
  EXTRA_FACILITIES,
  GROUP_PACKAGES,
  PAX_OPTIONS,
  PURPOSES,
  RESERVATION_FAQS,
  RESERVATION_HIGHLIGHTS,
  RESERVATION_RULES,
  SESSION_TIMES,
  WA_DISPLAY,
  ZONES,
  waLink,
} from '../data'

const inputBase =
  'w-full px-4 py-3 rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-0'

function todayISO() {
  return new Date().toISOString().split('T')[0]
}

function StepTitle({ step, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-7 h-7 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center">
        {step}
      </span>
      <h3 className="font-headline-sm text-headline-sm text-primary">
        {children}
      </h3>
    </div>
  )
}

export default function Reservasi() {
  const [zone, setZone] = useState(ZONES[0].name)
  const [pax, setPax] = useState(PAX_OPTIONS[0].value)
  const [purpose, setPurpose] = useState(PURPOSES[0])
  const [catatan, setCatatan] = useState('')
  const [openFaq, setOpenFaq] = useState(0)
  const formRef = useRef(null)
  const catatanRef = useRef(null)

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const pickZone = (name) => {
    setZone(name)
    scrollToForm()
  }

  const pickPackage = (waText) => {
    setCatatan(`Saya tertarik memesan: ${waText}.`)
    scrollToForm()
    setTimeout(() => catatanRef.current?.focus(), 400)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const nama = data.get('namaPemesan')
    const wa = data.get('waPemesan')
    const email = data.get('emailPemesan') || '-'
    const tanggal = data.get('tanggalKunjungan')
    const sesi = data.get('sesiWaktu')
    const fasilitas = data.getAll('fasilitas')
    const fasilitasText = fasilitas.length ? fasilitas.join(', ') : 'Tidak ada'

    const message =
      `Halo Admin Oasis x Yosusi Metro Square!%0ASaya ingin melakukan *Reservasi Meja*:%0A%0A` +
      `*Nama:* ${encodeURIComponent(nama)}%0A` +
      `*No. WA:* ${encodeURIComponent(wa)}%0A` +
      `*Email:* ${encodeURIComponent(email)}%0A` +
      `*Tanggal:* ${encodeURIComponent(tanggal)}%0A` +
      `*Sesi Waktu:* ${encodeURIComponent(sesi)}%0A` +
      `*Jumlah Tamu:* ${encodeURIComponent(pax)}%0A` +
      `*Zona Duduk:* ${encodeURIComponent(zone)}%0A` +
      `*Tujuan Acara:* ${encodeURIComponent(purpose)}%0A` +
      `*Fasilitas Tambahan:* ${encodeURIComponent(fasilitasText)}%0A` +
      `*Catatan:* ${encodeURIComponent(catatan || '-')}%0A%0AMohon konfirmasinya ya, terima kasih!`

    window.open(`https://wa.me/6285727434485?text=${message}`, '_blank')
  }

  return (
    <div className="flex flex-col w-full">
      {/* 1. Header & Breadcrumb */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant"
            >
              <a className="hover:text-primary transition-colors" href="/">
                Beranda
              </a>
              <Icon name="chevron_right" className="text-[16px]" />
              <span className="text-primary font-bold">
                Reservasi Meja &amp; Sewa Tempat
              </span>
            </nav>
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
              <Icon name="verified" className="text-[16px]" />
              <span className="font-label-sm text-label-sm uppercase tracking-wider">
                Garansi Meja Nyaman Magelang
              </span>
            </div>
            <h1 className="font-display-lg text-display-lg text-primary">
              Reservasi Meja &amp; Private Booking di Oasis x Yosusi
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Pastikan spot meja favorit Anda siap sambut kedatangan. Pilihan
              ideal untuk kumpul keluarga hangat, sesi fokus nugas/skripsi,
              perayaan ulang tahun, hingga arisan dan rapat komunitas di kawasan
              Metro Square Mertoyudan.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-80 p-5 rounded-xl bg-surface-container-lowest shadow-md flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Status Layanan Meja
              </span>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary-container" />
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Icon
                name="event_available"
                className="text-secondary-container text-[24px]"
              />
              <span className="font-headline-sm text-headline-sm text-primary">
                Meja Ready Hari Ini
              </span>
            </div>
            <div className="px-3 py-2 rounded-lg bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md flex items-center gap-2">
              <Icon name="schedule" className="text-[18px]" />
              <span>Tersisa 8 slot jam makan malam</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {RESERVATION_HIGHLIGHTS.map((h) => (
            <div
              key={h.title}
              className="p-6 rounded-xl bg-surface-container-low shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${h.iconClass}`}
              >
                <Icon name={h.icon} className="text-[24px]" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {h.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {h.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Zona Duduk */}
      <section className="w-full bg-surface-container py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                01 / Pilihan Area Duduk
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Eksplorasi Karakter Zona Duduk
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Sesuaikan suasana meja dengan agenda Anda. Klik zona di bawah
              untuk langsung memilihnya di formulir reservasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ZONES.map((z) => {
              const selected = zone === z.name
              return (
                <div
                  key={z.name}
                  className={`group rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col ${
                    selected ? 'ring-2 ring-secondary-container' : ''
                  }`}
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      alt={z.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={z.img}
                      loading="lazy"
                    />
                    <div
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-sm text-label-sm ${z.badgeClass}`}
                    >
                      {z.badge}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-primary">
                        <Icon name={z.icon} className="text-[20px]" />
                        <h3 className="font-headline-sm text-headline-sm">
                          {z.name}
                        </h3>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {z.desc}
                      </p>
                    </div>
                    <button
                      className="w-full py-2.5 px-4 rounded-lg bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-2"
                      onClick={() => pickZone(z.name)}
                      type="button"
                    >
                      <span>{selected ? 'Zona Terpilih' : 'Pilih Zona Ini'}</span>
                      <Icon name="arrow_downward" className="text-[18px]" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Formulir Pemesanan */}
      <section
        className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-16"
        id="form-reservasi"
        ref={formRef}
      >
        <div className="flex flex-col gap-2 mb-10">
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
            02 / Formulir Reservasi
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary">
            Lengkapi Detail Kunjungan Anda
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            className="lg:col-span-8 p-6 md:p-8 rounded-xl bg-surface-container-lowest shadow-md flex flex-col gap-8"
            onSubmit={handleSubmit}
          >
            {/* Step 1 */}
            <div className="flex flex-col gap-4">
              <StepTitle step={1}>Informasi Pemesan</StepTitle>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="namaPemesan"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    className={inputBase}
                    id="namaPemesan"
                    name="namaPemesan"
                    placeholder="Contoh: Budi Santoso"
                    required
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="waPemesan"
                  >
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    className={inputBase}
                    id="waPemesan"
                    name="waPemesan"
                    placeholder="Contoh: 081234567890"
                    required
                    type="tel"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="emailPemesan"
                >
                  Alamat Email{' '}
                  <span className="text-on-surface-variant">(Opsional)</span>
                </label>
                <input
                  className={inputBase}
                  id="emailPemesan"
                  name="emailPemesan"
                  placeholder="nama@email.com"
                  type="email"
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col gap-4">
              <StepTitle step={2}>Jadwal &amp; Waktu Kunjungan</StepTitle>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="tanggalKunjungan"
                  >
                    Pilih Tanggal *
                  </label>
                  <input
                    className={inputBase}
                    id="tanggalKunjungan"
                    name="tanggalKunjungan"
                    defaultValue={todayISO()}
                    min={todayISO()}
                    required
                    type="date"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="sesiWaktu"
                  >
                    Sesi Waktu Kunjungan *
                  </label>
                  <select
                    className={inputBase}
                    id="sesiWaktu"
                    name="sesiWaktu"
                    defaultValue={SESSION_TIMES[3]}
                    required
                  >
                    {SESSION_TIMES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col gap-4">
              <StepTitle step={3}>Jumlah Tamu &amp; Area Pilihan</StepTitle>
              <div className="flex flex-col gap-2">
                <span className="font-label-md text-label-md text-on-surface">
                  Estimasi Jumlah Tamu (Pax)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {PAX_OPTIONS.map((p) => {
                    const selected = pax === p.value
                    return (
                      <button
                        className={`p-3 rounded-lg font-label-md text-label-md text-left transition-all ${
                          selected
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                        }`}
                        key={p.value}
                        onClick={() => setPax(p.value)}
                        type="button"
                      >
                        <div className="font-bold">{p.title}</div>
                        <div
                          className={
                            selected ? 'opacity-80' : 'text-on-surface-variant'
                          }
                        >
                          {p.sub}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="zonaDuduk"
                >
                  Preferensi Zona Duduk
                </label>
                <select
                  className={inputBase}
                  id="zonaDuduk"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                >
                  {ZONES.map((z) => (
                    <option key={z.name} value={z.name}>
                      {z.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col gap-4">
              <StepTitle step={4}>
                Tujuan Acara &amp; Kebutuhan Tambahan
              </StepTitle>
              <div className="flex flex-col gap-2">
                <span className="font-label-md text-label-md text-on-surface">
                  Tujuan Kunjungan
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {PURPOSES.map((p) => {
                    const selected = purpose === p
                    return (
                      <button
                        className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all ${
                          selected
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                        }`}
                        key={p}
                        onClick={() => setPurpose(p)}
                        type="button"
                      >
                        {p}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label-md text-label-md text-on-surface">
                  Fasilitas Tambahan (Opsional)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EXTRA_FACILITIES.map((f) => (
                    <label
                      className="flex items-center gap-3 p-3 rounded-lg bg-surface cursor-pointer hover:bg-surface-container-low transition-colors"
                      key={f}
                    >
                      <input
                        className="w-4 h-4 accent-primary"
                        name="fasilitas"
                        type="checkbox"
                        value={f}
                      />
                      <span className="font-body-md text-body-md text-on-surface">
                        {f === 'Butuh Kursi Bayi'
                          ? 'Butuh Kursi Bayi (High Chair)'
                          : f === 'Colokan Tambahan'
                            ? 'Colokan Tambahan (Roll Kabel)'
                            : f === 'Pre-order Menu'
                              ? 'Pre-order Menu (Siap Saji)'
                              : f}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="catatanKhusus"
                >
                  Catatan Khusus Tambahan
                </label>
                <textarea
                  className={inputBase}
                  id="catatanKhusus"
                  ref={catatanRef}
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Tuliskan permintaan khusus, misal: dekat jendela, paket rombongan yang dipilih, atau info alergi..."
                  rows="3"
                />
              </div>
              <button
                className="w-full py-4 px-6 rounded-xl bg-secondary-container text-on-secondary-container font-headline-sm text-headline-sm hover:bg-secondary transition-all shadow-md flex items-center justify-center gap-3"
                type="submit"
              >
                <Icon name="chat" className="text-[24px]" />
                <span>Konfirmasi &amp; Kirim Reservasi via WhatsApp</span>
              </button>
            </div>
          </form>

          {/* Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="p-6 rounded-xl bg-primary text-on-primary shadow-md flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Icon
                  name="support_agent"
                  className="text-tertiary-fixed text-[28px]"
                />
                <h3 className="font-headline-sm text-headline-sm">
                  Ada Pertanyaan Khusus?
                </h3>
              </div>
              <p className="font-body-sm text-body-sm text-inverse-primary">
                Tim kami siap membantu pengaturan meja untuk acara spesial atau
                kebutuhan rombongan besar.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-start gap-3">
                  <Icon name="call" className="text-tertiary-fixed text-[20px]" />
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-inverse-primary">
                      Hotline Resmi Oasis x Yosusi
                    </span>
                    <a
                      className="font-headline-sm text-headline-sm hover:underline"
                      href={waLink()}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {WA_DISPLAY}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icon
                    name="schedule"
                    className="text-tertiary-fixed text-[20px]"
                  />
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-inverse-primary">
                      Jam Buka
                    </span>
                    <span className="font-body-md text-body-md">
                      Setiap Hari, 09.00 - 22.00 WIB
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icon
                    name="location_on"
                    className="text-tertiary-fixed text-[20px]"
                  />
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-inverse-primary">
                      Alamat
                    </span>
                    <span className="font-body-md text-body-md">
                      Ruko Metro Square 4a, Mertoyudan, Magelang
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-4">
              <h3 className="font-headline-sm text-headline-sm text-primary">
                Ketentuan Reservasi
              </h3>
              <ul className="flex flex-col gap-3 font-body-sm text-body-sm text-on-surface-variant">
                {RESERVATION_RULES.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <Icon
                      name="check_circle"
                      className="text-secondary text-[18px] shrink-0"
                    />
                    <span>
                      {r.split('**').map((seg, idx) =>
                        idx % 2 === 1 ? (
                          <strong key={idx}>{seg}</strong>
                        ) : (
                          <span key={idx}>{seg}</span>
                        ),
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Icon name="lightbulb" className="text-[22px]" />
                <h3 className="font-headline-sm text-headline-sm">Tips Hemat</h3>
              </div>
              <p className="font-body-sm text-body-sm">
                Pilih add-on paket rombongan di bawah untuk mendapatkan{' '}
                <strong>bonus voucher cemilan</strong> dan{' '}
                <strong>free refill</strong> minuman tertentu!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Paket Rombongan */}
      <section className="w-full bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col gap-2 mb-10">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
              03 / Paket Rombongan
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Paket Khusus Rombongan &amp; Event
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Lebih praktis dan hemat untuk acara kelompok, kerja tim, maupun
              kumpul keluarga.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GROUP_PACKAGES.map((pkg) =>
              pkg.featured ? (
                <div
                  className="p-6 rounded-xl bg-primary text-on-primary shadow-xl flex flex-col justify-between gap-6 relative overflow-hidden"
                  key={pkg.name}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                        {pkg.featuredLabel}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                        {pkg.min}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md">
                        {pkg.name}
                      </h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="font-label-md text-label-md text-inverse-primary">
                          Mulai Dari
                        </span>
                        <span className="font-headline-lg text-headline-lg text-tertiary-fixed">
                          {pkg.price}
                        </span>
                        <span className="font-label-md text-label-md text-inverse-primary">
                          /pax
                        </span>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-inverse-primary">
                      {pkg.features.map((f) => (
                        <li className="flex items-center gap-2" key={f}>
                          <Icon
                            name="done"
                            className="text-[16px] text-tertiary-fixed"
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    className="w-full py-3 px-4 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg hover:bg-secondary transition-colors"
                    onClick={() => pickPackage(pkg.waText)}
                    type="button"
                  >
                    Pilih Paket Favorit
                  </button>
                </div>
              ) : (
                <div
                  className="p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-6"
                  key={pkg.name}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                        {pkg.min}
                      </span>
                      <Icon
                        name={pkg.icon}
                        className="text-primary text-[24px]"
                      />
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md text-primary">
                        {pkg.name}
                      </h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="font-label-md text-label-md text-on-surface-variant">
                          Mulai Dari
                        </span>
                        <span className="font-headline-lg text-headline-lg text-secondary">
                          {pkg.price}
                        </span>
                        <span className="font-label-md text-label-md text-on-surface-variant">
                          /pax
                        </span>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-on-surface-variant">
                      {pkg.features.map((f) => (
                        <li className="flex items-center gap-2" key={f}>
                          <Icon
                            name="done"
                            className="text-[16px] text-primary"
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    className="w-full py-3 px-4 rounded-lg bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-colors"
                    onClick={() => pickPackage(pkg.waText)}
                    type="button"
                  >
                    Pilih Paket Ini
                  </button>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 5. FAQ Accordion */}
      <section className="w-full max-w-4xl mx-auto px-6 lg:px-12 py-16">
        <div className="flex flex-col gap-2 text-center mb-10">
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
            04 / Bantuan Cepat
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary">
            Pertanyaan Seputar Reservasi Meja
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          {RESERVATION_FAQS.map((f, i) => {
            const open = openFaq === i
            return (
              <div
                className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden"
                key={f.q}
              >
                <button
                  aria-expanded={open}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-headline-sm text-headline-sm text-primary"
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  type="button"
                >
                  <span>{f.q}</span>
                  <Icon
                    name="expand_more"
                    className={`transition-transform duration-300 ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {!open ? null : (
                  <div className="px-5 pb-5 font-body-md text-body-md text-on-surface-variant">
                    {f.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}