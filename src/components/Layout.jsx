import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FloatingWhatsApp from './FloatingWhatsApp'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

export default function Layout() {
  return (
    <div className="bg-surface font-body-md text-on-surface">
      <ScrollManager />
      <Header />
      <main className="w-full pt-20 bg-surface">
        <Outlet />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  )
}