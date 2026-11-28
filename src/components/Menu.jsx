import { useState } from 'react'
import Icon from './Icon'
import {
  CAMILAN_ITEMS,
  COMBO_ITEMS,
  KOPI_ITEMS,
  MENU_TABS,
  RAMEN_ITEMS,
  waLink,
} from '../data'

function RamenCard({ item }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-surface-container-lowest shadow-md flex flex-col group hover:shadow-xl transition-all">
      <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          alt={item.alt}
          src={item.img}
          loading="lazy"
        />
        {item.badge && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow-sm ${item.badgeClass}`}
          >
            {item.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-surface-container-lowest/95 backdrop-blur font-headline-sm text-headline-sm text-primary font-bold shadow-sm">
          {item.price}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-headline-sm text-headline-sm text-primary">
            {item.name}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {item.desc}
          </p>
        </div>
        <div className="flex items-center justify-between pt-2">
          <span
            className={`flex items-center gap-1 font-label-sm text-label-sm ${
              item.metaClass || 'text-on-surface-variant'
            }`}
          >
            <Icon name={item.meta.icon} className="text-[16px] text-secondary" />
            {item.meta.text}
          </span>
          <a
            className="px-3 py-1.5 rounded-lg bg-surface-container text-primary font-label-md text-label-md hover:bg-secondary-container hover:text-on-secondary-container transition-all"
            href={waLink(item.waText)}
            rel="noopener noreferrer"
            target="_blank"
          >
            Pesan Menu
          </a>
        </div>
      </div>
    </div>
  )
}

function DrinkCard({ item }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-surface-container-lowest shadow-md flex flex-col group">
      <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          alt={item.alt}
          src={item.img}
          loading="lazy"
        />
        {item.badge && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-sm text-label-sm font-bold ${item.badgeClass}`}
          >
            {item.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-surface-container-lowest/95 backdrop-blur font-headline-sm text-headline-sm text-primary font-bold">
          {item.price}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-headline-sm text-headline-sm text-primary">
            {item.name}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {item.desc}
          </p>
        </div>
        <a
          className="px-4 py-2 rounded-lg bg-surface-container text-primary text-center font-label-md text-label-md hover:bg-secondary-container hover:text-on-secondary-container transition-all"
          href={waLink(item.waText)}
          rel="noopener noreferrer"
          target="_blank"
        >
          Order via WhatsApp
        </a>
      </div>
    </div>
  )
}

function CamilanCard({ item }) {
  return (
    <div className="rounded-2xl p-6 bg-surface-container-lowest shadow-md flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary">
            {item.name}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            {item.desc}
          </p>
        </div>
        <span className="font-headline-sm text-headline-sm text-secondary font-bold shrink-0 ml-2">
          {item.price}
        </span>
      </div>
    </div>
  )
}

function ComboCard({ item }) {
  return (
    <div className="rounded-2xl p-6 bg-surface-container-lowest shadow-md border-l-4 border-secondary-container flex flex-col justify-between gap-4">
      <div>
        <div className="flex justify-between items-start">
          <h3 className="font-headline-sm text-headline-sm text-primary">
            {item.name}
          </h3>
          <span className="font-headline-md text-headline-md text-secondary font-bold">
            {item.price}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {item.desc}
        </p>
      </div>
      <a
        className="px-4 py-2 rounded-lg bg-secondary-container text-on-secondary-container text-center font-label-md text-label-md"
        href={waLink(item.waText)}
        rel="noopener noreferrer"
        target="_blank"
      >
        {item.cta}
      </a>
    </div>
  )
}

function PromoCallout() {
  return (
    <div className="rounded-2xl p-8 bg-primary-container text-on-primary flex flex-col justify-between shadow-lg">
      <div className="flex flex-col gap-3">
        <div className="w-12 h-12 rounded-xl bg-surface/10 flex items-center justify-center text-inverse-primary">
          <Icon name="local_cafe" className="text-[28px]" />
        </div>
        <span className="font-headline-md text-headline-md text-on-primary">
          Makan Ramen Gratis Es Teh?
        </span>
        <p className="font-body-sm text-body-sm text-on-primary-container">
          Tunjukkan Kartu Tanda Mahasiswa (KTM) aktif Untidar, Akmil, atau
          kampus mana saja setiap Senin - Kamis untuk promo spesial nugas!
        </p>
      </div>
      <a
        className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg hover:bg-secondary transition-all"
        href={waLink()}
        rel="noopener noreferrer"
        target="_blank"
      >
        <span>Tanya Promo Kasir</span>
        <Icon name="arrow_forward" className="text-[18px]" />
      </a>
    </div>
  )
}

export default function Menu() {
  const [tab, setTab] = useState('ramen')

  const tabBase =
    'px-5 py-2.5 rounded-full font-label-lg text-label-lg transition-all shrink-0'
  const tabActive = 'bg-primary text-on-primary shadow-sm'
  const tabIdle =
    'bg-surface-container-high text-on-surface-variant hover:text-on-surface'

  return (
    <section className="w-full bg-surface py-16 lg:py-24" id="menu-pilihan">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-8 bg-secondary-container" />
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
                Daftar Pilihan Favorit
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Menu Unggulan Berkualitas dengan Harga Mahasiswa
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high text-primary font-label-md text-label-md">
            <Icon name="verified_user" className="text-secondary text-[18px]" />
            Semua Bahan Halal, Segar &amp; Higienis
          </div>
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 border-none scrollbar-none"
          role="tablist"
        >
          {MENU_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={`${tabBase} ${tab === t.key ? tabActive : tabIdle}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'ramen' && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            role="tabpanel"
          >
            {RAMEN_ITEMS.map((item) => (
              <RamenCard key={item.name} item={item} />
            ))}
            <PromoCallout />
          </div>
        )}

        {tab === 'kopi' && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            role="tabpanel"
          >
            {KOPI_ITEMS.map((item) => (
              <DrinkCard key={item.name} item={item} />
            ))}
          </div>
        )}

        {tab === 'camilan' && (
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            role="tabpanel"
          >
            {CAMILAN_ITEMS.map((item) => (
              <CamilanCard key={item.name} item={item} />
            ))}
          </div>
        )}

        {tab === 'combo' && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            role="tabpanel"
          >
            {COMBO_ITEMS.map((item) => (
              <ComboCard key={item.name} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}