import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MentalPrison from './components/MentalPrison'
import StillUnsure from './components/StillUnsure'
import About from './components/About'
import CoachingProcess from './components/CoachingProcess'
import AreasOfMastery from './components/AreasOfMastery'
import Prices from './components/Prices'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MentalPrison />
        <StillUnsure />
        <About />
        <CoachingProcess />
        <AreasOfMastery />
        <Prices />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
