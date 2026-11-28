import Hero from '../components/Hero'
import About from '../components/About'
import Menu from '../components/Menu'
import Facilities from '../components/Facilities'
import Location from '../components/Location'
import Reviews from '../components/Reviews'
import Reservation from '../components/Reservation'

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Menu />
      <Facilities />
      <Location />
      <Reviews />
      <Reservation />
    </div>
  )
}