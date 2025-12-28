import { motion } from 'framer-motion'


export default function Hero() {
return (
<section id="hero" className="min-h-screen flex items-center justify-center text-center">
<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl px-6">
<h1 className="text-5xl font-extrabold mb-4">AI & Frontend Developer</h1>
<p className="text-lg text-slate-600 mb-6">
Building intelligent systems and clean, scalable user interfaces.
</p>
<div className="flex justify-center gap-4">
<a href="#projects" className="px-6 py-3 bg-indigo-500 rounded-xl hover:bg-indigo-600">View Projects</a>
<a href="#contact" className="px-6 py-3 border border-slate-500 rounded-xl hover:bg-white">Contact Me</a>
</div>
</motion.div>
</section>
)
}