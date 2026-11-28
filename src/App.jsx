import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Facilities from './components/Facilities'
import Location from './components/Location'
import Reviews from './components/Reviews'
import Reservation from './components/Reservation'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="bg-surface font-body-md text-on-surface">
      <Header />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <Hero />
          <About />
          <Menu />
          <Facilities />
          <Location />
          <Reviews />
          <Reservation />
        </div>
      </main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  )
}