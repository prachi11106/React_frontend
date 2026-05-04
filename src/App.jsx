// App.jsx — imports all sections and puts them together
import Navbar       from './components/Navbar'
import HeroSection  from './components/HeroSection'
import Features     from './components/Features'
import Testimonials from './components/Testimonials'
import Footer       from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      {/* Fixed top navigation */}
      <Navbar />

      <main>
        <HeroSection />   {/* Landing hero with CTA        */}
        <Features />      {/* About + Menu + Why us        */}
        <Testimonials />  {/* Customer reviews             */}
      </main>

      <Footer />
    </>
  )
}