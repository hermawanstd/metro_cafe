import Icon from './Icon'
import { WA_DISPLAY, waLink } from '../data'

export default function FloatingWhatsApp() {
  return (
    <aside className="fixed bottom-6 right-6 z-40">
      <a
        className="group flex items-center gap-3 px-4 py-3 rounded-full bg-primary text-on-primary shadow-[0_14px_32px_-6px_rgba(45,49,57,0.16)] hover:bg-primary-container transition-all"
        href={waLink()}
        rel="noopener noreferrer"
        target="_blank"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-fixed opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary-container" />
        </span>
        <Icon name="forum" className="text-[24px]" />
        <div className="flex flex-col text-left">
          <span className="font-label-sm text-label-sm text-inverse-primary">
            Chat &amp; Reservasi
          </span>
          <span className="font-label-lg text-label-lg font-bold">
            {WA_DISPLAY}
          </span>
        </div>
      </a>
    </aside>
  )
}