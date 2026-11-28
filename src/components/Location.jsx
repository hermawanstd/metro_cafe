import Icon from './Icon'
import { CONTACT_DETAILS, IMG, MAPS_URL } from '../data'

export default function Location() {
  return (
    <section
      className="w-full bg-surface py-16 lg:py-24"
      id="lokasi-jam-buka"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-2xl bg-surface-container-lowest p-8 lg:p-10 shadow-md flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
                  Lokasi Strategis
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                  Kunjungi Kami di Metro Square
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Terletak di jalur utama Mertoyudan Magelang, bersebelahan
                  dengan deretan bisnis Metro Square, hanya 3 menit dari Artos
                  Mall dan dekat dengan area kampus.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {CONTACT_DETAILS.map((d) => (
                  <div key={d.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary shrink-0 mt-0.5">
                      <Icon name={d.icon} className="text-[22px]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-lg text-label-lg font-bold text-primary">
                        {d.title}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {d.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-md"
                href={MAPS_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon name="directions" className="text-[20px]" />
                <span>Buka Petunjuk Arah di Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-md bg-surface-container flex flex-col relative min-h-[380px] lg:min-h-full">
            <div
              className="w-full h-full min-h-[360px] bg-cover bg-center relative"
              style={{ backgroundImage: `url('${IMG.maps}')` }}
            >
              <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center">
                <div className="p-6 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md shadow-2xl max-w-sm mx-4 flex flex-col gap-3 text-center items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center animate-bounce shadow-md">
                    <Icon name="restaurant" className="text-[26px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-headline-sm text-primary">
                      Oasis x Yosusi Ramen
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Ruko Metro Square No. 4a, Mertoyudan
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-secondary font-label-md text-label-md">
                    <Icon name="star" className="text-[18px]" />
                    <span>4.6 / 5.0 (520+ Reviews Google)</span>
                  </div>
                  <a
                    className="w-full py-2.5 px-4 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all"
                    href={MAPS_URL}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Lihat Rute Perjalanan
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}