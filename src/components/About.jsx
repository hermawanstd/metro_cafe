import Icon from './Icon'
import { IMG, PILLARS } from '../data'

export default function About() {
  return (
    <section
      className="w-full bg-surface-container-low py-16 lg:py-24"
      id="tentang-kami"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-xl bg-surface-container aspect-[4/3] lg:aspect-[3/4]">
              <img
                className="w-full h-full object-cover"
                alt="Warm cafe interior with communal table and rattan lamps"
                src={IMG.interior}
              />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:right-6 p-4 rounded-xl bg-surface-container-lowest shadow-lg max-w-xs">
              <div className="flex items-center gap-3">
                <Icon name="laptop_mac" className="text-secondary text-[28px]" />
                <p className="font-label-md text-label-md text-on-surface">
                  Spot favorit WFC Untidar, Akmil, dan freelancer Mertoyudan
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 order-1 lg:order-2">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-8 bg-secondary-container" />
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
                Cerita &amp; Konsep Kami
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Harmoni Kopi Santai &amp; Ramen Hangat di Koridor Mertoyudan
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Lahir dari kebutuhan ruang berkumpul yang nyaman di kawasan Ruko
              Metro Square Magelang,{' '}
              <strong>Oasis Coffee &amp; Milktea</strong> berkolaborasi dengan{' '}
              <strong>Yosusi Ramen</strong> menghadirkan pengalaman kuliner
              tanpa kompromi. Tidak perlu bingung saat satu orang ingin kopi
              susu kekinian, yang lain mendambakan segelas bubble tea dingin,
              sementara yang lainnya lapar berat ingin semangkuk ramen kuah
              kental panas.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Kami merancang ruang bernuansa{' '}
              <em>Warm Tactile Modernism</em>—memadukan kehangatan kayu
              natural, area meja panjang bebas gangguan dengan colokan mandiri,
              sudut santai sofa keluarga, hingga pojok playground yang ramah
              bagi buah hati Anda.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {PILLARS.map((p) => (
                <div
                  key={p.title}
                  className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-2"
                >
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                    <Icon name={p.icon} className="text-[20px]" />
                  </div>
                  <span className="font-headline-sm text-headline-sm text-primary">
                    {p.title}
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}