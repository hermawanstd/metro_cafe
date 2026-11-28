import Icon from './Icon'
import { FACILITIES } from '../data'

export default function Facilities() {
  return (
    <section
      className="w-full bg-surface-container-low py-16 lg:py-24"
      id="fasilitas-suasana"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
            Kenyamanan Tanpa Kompromi
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
            Fasilitas Komplit untuk Nugas, Kencan, Maupun Kumpul Keluarga
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Semua detail ruangan kami rancang agar Anda betah berlama-lama
            tanpa khawatir kehabisan baterai gawai ataupun si kecil bosan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACILITIES.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-4 hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
                <Icon name={f.icon} className="text-[28px]" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {f.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {f.desc}
                </p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant">
                <Icon
                  name={f.metaIcon || 'check'}
                  className="text-[16px] text-secondary"
                />
                {f.meta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}