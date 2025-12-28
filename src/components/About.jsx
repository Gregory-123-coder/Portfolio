import { motion } from 'framer-motion'


export default function About() {
return (
<section id="about" className="py-24">
<div className="max-w-5xl mx-auto px-6">
<motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-2xl p-8 shadow-lg">
<h2 className="text-3xl font-bold mb-4">About Me</h2>
<p className="text-slate-600">
B.Tech AI & Data Science student and AI Intern focused on difficulty prediction models,
machine learning pipelines, and modern frontend development.
</p>
</motion.div>
</div>
</section>
)
}