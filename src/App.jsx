import Nav from './components/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Services from './sections/Services.jsx'
import Philosophy from './sections/Philosophy.jsx'
import Footer from './sections/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Philosophy />
      </main>
      <Footer />
    </>
  )
}
