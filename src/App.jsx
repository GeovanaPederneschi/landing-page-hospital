import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Specialties from './components/Specialties'
import Structure from './components/Structure'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Specialties />
      <Structure />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}
