import { motion } from 'framer-motion'


export default function Experience() {
const items = [
{ title: 'AI Intern – Skill Guru Foundation', desc: 'Built ML models for difficulty prediction and evaluation.' },
{ title: 'Intern – Change Networks', desc: 'Flutter apps, API integration, UI workflows.' }
]


return (
<section id="experience" className="py-24">
<div className="max-w-5xl mx-auto px-6">
<h2 className="text-3xl font-bold mb-10">Experience</h2>
<div className="space-y-6">
{items.map((it, idx) => (
<motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.12 }} key={it.title} className="bg-white p-6 rounded-2xl">
<h3 className="font-semibold text-lg">{it.title}</h3>
<p className="text-slate-600">{it.desc}</p>
</motion.div>
))}
</div>
</div>
</section>
)
}