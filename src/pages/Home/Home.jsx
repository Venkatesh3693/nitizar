import Navbar from '../../components/Navbar.jsx'
import Hero from '../../components/Hero.jsx'
import AboutDoctor from '../../components/AboutDoctor.jsx'
import CTA from '../../components/CTA.jsx'
import HowItWorks from '../../components/HowItWorks.jsx'
import Features from '../../components/Features.jsx'
import Services from '../../components/Services.jsx'
import Blogs from '../../components/Blogs.jsx'
import FertilitySolutions from '../../components/FertilitySolutions.jsx'
import Footer from '../../components/Footer.jsx'
import CursorBurst from '../../components/CursorBurst.jsx'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <CursorBurst />
      <Navbar />
      <Hero />
      <AboutDoctor />
      <CTA />
      <HowItWorks />
      <Features />
      <Services />
      <Blogs />
      <FertilitySolutions />
      <Footer />
    </div>
  )
}
