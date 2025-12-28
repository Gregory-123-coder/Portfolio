import { motion } from 'framer-motion'


export default function Projects() {
const projects = [
{
title: 'Difficulty Prediction System',
desc: 'ML models to classify educational content difficulty.',
tech: 'Python, ML, NLP',
github: 'https://github.com/gregory-123-coder/difficulty-pred'
},
{
title: 'Pet Adoption App',
desc: 'Flutter app with Firebase auth and database.',
tech: 'Flutter, Firebase',
github: 'https://github.com/gregory-123-coder/pet-adopt'
}
]


return (
<section id="projects" className="py-24">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>
<div className="grid md:grid-cols-2 gap-8">
{projects.map((p, idx) => (
<motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }} key={p.title} className="bg-white p-6 rounded-2xl hover:scale-105 transition">
<h3 className="text-xl font-semibold mb-2">{p.title}</h3>
<p className="text-slate-600 mb-3">{p.desc}</p>
<div className="flex items-center justify-between">
<span className="text-sm text-indigo-400">{p.tech}</span>
<div className="flex gap-3">
<a href={p.github} target="_blank" rel="noreferrer" className="px-3 py-1 border rounded hover:bg-slate-700">GitHub</a>
</div>
</div>
</motion.div>
))}
</div>
</div>
</section>
)
}