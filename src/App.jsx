import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'


export default function App() {
return (
<div className="bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 text-slate-900">
<Navbar />
<main className="pt-20">
<Hero />
<About />
<Skills />
<Experience />
<Projects />
<Contact />
</main>
</div>
)
}