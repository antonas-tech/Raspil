import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Process from './components/Process'
import Footer from './components/Footer'
import LaserDivider from './components/LaserDivider'
import CTA from './components/CTA'

function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-steel-200 selection:bg-oak-400 selection:text-ink-950">
      <Header />
      <main>
        <Hero />
        <LaserDivider />
        <Services />
        <LaserDivider reverse />
        <WhyUs />
        <LaserDivider />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
