import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import TechStack from './components/TechStack'
import Portfolio from './components/Portfolio'
import Team from './components/Team'
import Insights from './components/Insights'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <TechStack />
        <Portfolio />
        <Team />
        <Insights />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
