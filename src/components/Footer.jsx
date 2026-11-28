import Icon from './Icon'
import { IMG, MAPS_URL, WA_DISPLAY, waLink } from '../data'

const PAYMENTS = ['QRIS All Payment', 'Kartu Kredit', 'Debit Card', 'Contactless NFC']

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low mt-16 pt-16 pb-12 shadow-[0_-1px_8px_rgba(59,36,24,0.04)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              alt="Oasis x Yosusi Logo"
              className="h-8 w-auto object-contain"
              src={IMG.logo}
            />
            <span className="font-headline-sm text-headline-sm text-primary">
              Oasis x Yosusi
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Sinergi kuliner artisanal antara racikan kopi &amp; specialty
            milktea kontemporer bersama kelezatan otentik mie ramen Jepang dalam
            kehangatan nongkrong khas Magelang.
          </p>
          <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
            <Icon name="schedule" className="text-[18px] text-secondary" />
            <span>Setiap Hari: 09.00 - 22.00 WIB</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-headline-sm text-headline-sm text-primary">
            Kunjungi Resto
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Ruko Metro Square, Jl. Jenderal Bambang Sugeng No. 4a, Mertoyudan,
            Magelang, Jawa Tengah 56172
          </p>
          <a
            className="inline-flex items-center gap-2 text-secondary font-label-lg text-label-lg hover:underline mt-1"
            href={MAPS_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon name="pin_drop" className="text-[18px]" />
            <span>Petunjuk Arah Google Maps</span>
          </a>
          <a
            className="inline-flex items-center gap-2 text-on-surface-variant font-label-md text-label-md hover:text-on-surface mt-1"
            href="https://instagram.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon name="photo_camera" className="text-[18px]" />
            <span>@oasisxyosusi.magelang</span>
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-headline-sm text-headline-sm text-primary">
            Layanan &amp; Kontak
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Reservasi meja WFC, kumpul komunitas, arisan keluarga, hingga
            pesanan cepat antar via WhatsApp.
          </p>
          <div className="flex flex-col gap-1">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Hotline WhatsApp Reservasi:
            </span>
            <a
              className="font-headline-sm text-headline-sm text-primary hover:text-secondary-container transition-colors"
              href={waLink()}
              rel="noopener noreferrer"
              target="_blank"
            >
              {WA_DISPLAY}
            </a>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm mt-1">
            <Icon name="wifi" className="text-[16px]" />
            <span>Wi-Fi Cepat &amp; Banyak Colokan Listrik</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-headline-sm text-headline-sm text-primary">
            Metode Pembayaran
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Menerima transaksi non-tunai bebas repot untuk kenyamanan Anda.
          </p>
          <div className="flex flex-wrap gap-2">
            {PAYMENTS.map((p) => (
              <span
                key={p}
                className="px-3 py-1.5 rounded-lg bg-surface-container-highest text-on-surface font-label-md text-label-md"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-label-md text-label-md text-on-surface-variant">
        <p>
          © 2025 Oasis Coffee &amp; Milktea x Yosusi Ramen Metro Square
          Mertoyudan. Seluruh hak cipta dilindungi.
        </p>
        <div className="flex gap-6">
          <a className="hover:text-on-surface transition-colors" href="#">
            Syarat &amp; Ketentuan
          </a>
          <a className="hover:text-on-surface transition-colors" href="#">
            Kebijakan Privasi
          </a>
        </div>
      </div>
    </footer>
  )
}