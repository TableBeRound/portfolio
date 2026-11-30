import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { site } from './content/site'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <div className="wrap">
          <p className="value-statement">{site.valueStatement}</p>
        </div>
        <Projects />
      </main>
    </>
  )
}
