import { motion } from 'framer-motion'


export default function Skills() {
const skills = [
{ title: 'AI / ML', items: ['Python', 'ML Models', 'Difficulty Prediction', 'RAG'] },
{ title: 'Frontend', items: ['React', 'Angular', 'Flutter', 'Tailwind'] },
{ title: 'Tools', items: ['Git', 'Firebase', 'SQL', 'APIs'] },
]


return (
<section id="skills" className="py-24">
<div className="max-w-6xl mx-auto px-6">
<h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
<div className="grid md:grid-cols-3 gap-8">
{skills.map((skill, idx) => (
<motion.div key={skill.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.12 }} className="bg-white p-6 rounded-2xl hover:-translate-y-2 transition">
<h3 className="text-xl font-semibold mb-4">{skill.title}</h3>
<ul className="text-slate-600 space-y-2">
{skill.items.map(item => <li key={item}>• {item}</li>)}
</ul>
</motion.div>
))}
</div>
</div>
</section>
)
}