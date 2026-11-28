import { Link } from 'react-router-dom'
import Icon from './Icon'
import { FAQS, WA_DISPLAY, waLink } from '../data'

const AREAS = [
  { value: 'Indoor AC', label: 'Indoor AC' },
  { value: 'Area WFC', label: 'Meja WFC' },
  { value: 'Playground Anak', label: 'Dekat Playground' },
  { value: 'Outdoor Smoking', label: 'Outdoor' },
]

function handleReservation(event) {
  event.preventDefault()
  const name = document.getElementById('res-name').value
  const phone = document.getElementById('res-phone').value
  const datetime = document.getElementById('res-datetime').value
  const pax = document.getElementById('res-pax').value
  const areaEl = document.querySelector('input[name="area"]:checked')
  const area = areaEl ? areaEl.value : 'Indoor'
  const notes = document.getElementById('res-notes').value || '-'

  const message =
    `Halo Kasir Oasis x Yosusi Metro Square,%0A` +
    `Saya ingin melakukan reservasi meja:%0A%0A` +
    `- Nama: ${encodeURIComponent(name)}%0A` +
    `- No WhatsApp: ${encodeURIComponent(phone)}%0A` +
    `- Waktu Kunjungan: ${encodeURIComponent(datetime)}%0A` +
    `- Jumlah Tamu: ${encodeURIComponent(pax)}%0A` +
    `- Pilihan Area: ${encodeURIComponent(area)}%0A` +
    `- Catatan: ${encodeURIComponent(notes)}%0A%0A` +
    `Mohon konfirmasi ketersediaan meja. Terima kasih!`

  window.open(`https://wa.me/6285727434485?text=${message}`, '_blank')
}

export default function Reservation() {
  const inputClass =
    'w-full px-4 py-3 rounded-lg bg-surface-container-low text-primary placeholder-on-surface-variant/50 focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary transition-all font-body-sm text-body-sm'

  return (
    <section className="w-full bg-surface py-16 lg:py-24" id="reservasi">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-surface-container-lowest p-8 lg:p-10 shadow-xl flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-8 bg-secondary-container" />
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
                  Booking Praktis
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                Formulir Reservasi Meja
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Hindari antre saat jam makan malam dan amankan spot favorit Anda
                untuk nugas atau acara keluarga bersama tim Oasis x Yosusi.
              </p>
              <Link
                className="inline-flex items-center gap-1 self-start font-label-md text-label-md text-secondary hover:underline"
                to="/reservasi"
              >
                Buka formulir reservasi lengkap &amp; paket rombongan
                <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </div>

            <form
              className="flex flex-col gap-5"
              onSubmit={handleReservation}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-primary font-bold"
                    htmlFor="res-name"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    className={inputClass}
                    id="res-name"
                    placeholder="Contoh: Budi Santoso"
                    required
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-primary font-bold"
                    htmlFor="res-phone"
                  >
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    className={inputClass}
                    id="res-phone"
                    placeholder="Contoh: 081234567890"
                    required
                    type="tel"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-primary font-bold"
                    htmlFor="res-datetime"
                  >
                    Tanggal &amp; Waktu Kunjungan
                  </label>
                  <input
                    className={inputClass}
                    id="res-datetime"
                    required
                    type="datetime-local"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-label-md text-label-md text-primary font-bold"
                    htmlFor="res-pax"
                  >
                    Jumlah Tamu
                  </label>
                  <select className={inputClass} id="res-pax">
                    <option value="1-4 Orang">1 - 4 Orang (Santai / Nugas)</option>
                    <option value="5-10 Orang">
                      5 - 10 Orang (Keluarga / Teman)
                    </option>
                    <option value="Rombongan 10+ Orang">
                      Rombongan 10+ Orang (Acara Komunitas)
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label-md text-label-md text-primary font-bold">
                  Pilihan Ruangan / Area Favorit
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {AREAS.map((a, i) => (
                    <label
                      key={a.value}
                      className="flex items-center gap-2 p-3 rounded-lg bg-surface-container-low cursor-pointer hover:bg-surface-container"
                    >
                      <input
                        defaultChecked={i === 0}
                        className="accent-secondary"
                        name="area"
                        type="radio"
                        value={a.value}
                      />
                      <span className="font-label-sm text-label-sm text-primary">
                        {a.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  className="font-label-md text-label-md text-primary font-bold"
                  htmlFor="res-notes"
                >
                  Catatan Khusus (Opsional)
                </label>
                <textarea
                  className={inputClass}
                  id="res-notes"
                  placeholder="Contoh: Butuh 1 baby chair / butuh colokan charger banyak untuk kelompok tugas"
                  rows="2"
                />
              </div>

              <button
                className="w-full py-4 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg font-bold hover:bg-secondary hover:text-on-secondary transition-all shadow-md flex items-center justify-center gap-2 mt-2"
                type="submit"
              >
                <Icon name="send" className="text-[20px]" />
                <span>Kirim Reservasi ke Meja Kasir via WhatsApp</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-8 rounded-2xl bg-primary text-on-primary shadow-xl flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <Icon name="chat" className="text-[28px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-primary">
                    Layanan Antar &amp; Pesan Cepat
                  </span>
                  <span className="font-label-sm text-label-sm text-inverse-primary">
                    Respon Cepat Tim Kasir
                  </span>
                </div>
              </div>
              <p className="font-body-md text-body-md text-inverse-on-surface">
                Mau take-away tanpa antre atau order dalam jumlah banyak untuk
                acara kantor/kampus? Hubungi tim kami langsung melalui sambungan
                resmi WhatsApp.
              </p>
              <div className="flex flex-col gap-2 p-4 rounded-xl bg-surface/10">
                <span className="font-label-sm text-label-sm text-inverse-primary">
                  Nomor Hotline Resmi:
                </span>
                <a
                  className="font-headline-md text-headline-md text-secondary-fixed hover:underline font-bold"
                  href={waLink()}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {WA_DISPLAY}
                </a>
                <span className="font-label-sm text-label-sm text-inverse-on-surface/70">
                  Tersedia Setiap Hari: 09.00 – 22.00 WIB
                </span>
              </div>
              <a
                className="w-full py-3.5 px-4 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-center font-label-lg text-label-lg font-bold hover:bg-secondary-fixed-dim transition-all"
                href={waLink('Halo Oasis x Yosusi, saya mau pesan menu hari ini')}
                rel="noopener noreferrer"
                target="_blank"
              >
                Chat WhatsApp Sekarang
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-md flex flex-col gap-4">
              <span className="font-headline-sm text-headline-sm text-primary">
                Pertanyaan Umum (FAQ)
              </span>
              <div className="flex flex-col gap-3 font-body-sm text-body-sm text-on-surface-variant">
                {FAQS.map((f) => (
                  <div key={f.q}>
                    <strong className="text-primary block font-bold">
                      {f.q}
                    </strong>
                    {f.a}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}