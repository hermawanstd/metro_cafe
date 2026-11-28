import { Link } from 'react-router-dom'
import Icon from './Icon'
import { IMG, STATS, WA_DISPLAY, waLink } from '../data'

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-surface py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-md text-label-md">
                <Icon name="location_on" className="text-[16px] text-secondary" />
                Ruko Metro Square Mertoyudan, Magelang
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md">
                <span className="w-2 h-2 rounded-full bg-secondary-container" />
                Buka Setiap Hari 09.00 - 22.00 WIB
              </span>
            </div>

            <h1 className="font-display-lg text-display-lg text-primary tracking-tight leading-tight">
              Tempat Nongkrong, Nugas &amp; Kulineran Favorit di Metro Square
              Magelang
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Sinergi kuliner artisanal khas Mertoyudan: hangatnya seduhan
              specialty coffee &amp; milktea boba dari Oasis berpadu dengan
              gurih otentik kuah ramen Yosusi. Nyaman untuk WFC, kumpul
              keluarga, dan ramah kantong mahasiswa.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-md"
                to="/reservasi"
              >
                <Icon name="table_restaurant" className="text-[20px]" />
                <span>Reservasi Meja</span>
              </Link>
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-surface-container-high text-primary font-label-lg text-label-lg hover:bg-surface-variant transition-all"
                href="#menu-pilihan"
              >
                <Icon name="restaurant_menu" className="text-[20px]" />
                <span>Lihat Menu Favorit</span>
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-surface-container text-on-surface-variant font-label-lg text-label-lg hover:text-primary transition-all"
                href={waLink()}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon name="chat" className="text-[20px] text-secondary" />
                <span>WA {WA_DISPLAY}</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container-low shadow-sm"
                >
                  <Icon name={s.icon} className="text-secondary text-[22px]" />
                  <div className="flex flex-col">
                    <span className="font-label-lg text-label-lg font-bold text-primary">
                      {s.value}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      {s.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-surface-container-high aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5]">
              <img
                className="w-full h-full object-cover"
                alt="Ramen, brown sugar boba milk tea, and hot latte on a rustic wooden table"
                src={IMG.hero}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-lg flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0">
                    <Icon name="ramen_dining" className="text-[22px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-lg text-label-lg font-bold text-primary">
                      Signature Toripaitan &amp; Boba
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      100% Halal | Fresh Daily Made
                    </span>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-surface-container-high text-secondary font-label-md text-label-md font-bold">
                  Mulai Rp 15.000
                </span>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary shadow-xl">
              <Icon name="verified" className="text-secondary-fixed text-[20px]" />
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-inverse-primary leading-none">
                  Spesial Magelang
                </span>
                <span className="font-label-md text-label-md font-bold leading-none mt-1">
                  2 Vibe dalam 1 Tempat
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}