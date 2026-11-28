import Icon from './Icon'
import { REVIEWS } from '../data'

function Stars({ count }) {
  return (
    <div className="flex text-secondary">
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="star" className="text-[16px]" />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      className="w-full bg-surface-container-low py-16 lg:py-24"
      id="ulasan"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
              Ulasan Pengunjung
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Kata Mereka yang Sudah Nongkrong &amp; Kulineran
            </h2>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-lowest shadow-sm">
            <span className="font-display-lg text-headline-lg text-primary font-extrabold">
              4.6
            </span>
            <div className="flex flex-col">
              <div className="flex text-secondary">
                <Icon name="star" className="text-[18px]" />
                <Icon name="star" className="text-[18px]" />
                <Icon name="star" className="text-[18px]" />
                <Icon name="star" className="text-[18px]" />
                <Icon name="star_half" className="text-[18px]" />
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Berdasarkan 520+ Review Asli Google
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="p-6 rounded-2xl bg-surface-container-lowest shadow-md flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <Stars count={r.stars} />
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {r.tag}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface italic">
                  {r.text}
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-primary">
                  {r.initial}
                </div>
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg font-bold text-primary">
                    {r.name}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {r.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}