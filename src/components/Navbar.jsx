import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { motion, AnimatePresence } from 'framer-motion'


export default function Navbar() {
const [open, setOpen] = useState(false)
const links = [
{ name: 'About', href: '#about' },
{ name: 'Skills', href: '#skills' },
{ name: 'Experience', href: '#experience' },
{ name: 'Projects', href: '#projects' },
{ name: 'Contact', href: '#contact' },
]


const menuVariants = {
hidden: { opacity: 0, y: -10 },
visible: { opacity: 1, y: 0, transition: { stiffness: 260 } }
}


return (
<nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur border-b border-slate-300">
<div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
<a href="#hero" className="font-bold text-lg">Gregory Robert</a>


{/* Desktop links */}
<div className="hidden md:flex gap-6">
{links.map(link => (
<a key={link.name} href={link.href} className="hover:text-indigo-600 transition">
{link.name}
</a>
))}
</div>


{/* Right social links */}
<div className="hidden md:flex items-center gap-4">
<a href="https://github.com/gregory-123-coder" target="_blank" rel="noreferrer" className="hover:text-indigo-600">GitHub</a>
<a href="https://www.linkedin.com/in/gregory-robert-7441512b5" target="_blank" rel="noreferrer" className="hover:text-indigo-600">LinkedIn</a>
</div>


{/* Mobile Hamburger */}
<div className="md:hidden">
<button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="p-2 rounded bg-white/60">
{open ? <HiX size={22} /> : <HiMenu size={22} />}
</button>
</div>
</div>


{/* Mobile Menu (animated with framer-motion) */}
<AnimatePresence>
{open && (
<motion.div initial="hidden" animate="visible" exit="hidden" variants={menuVariants} className="md:hidden bg-slate-900/95 border-t border-slate-300">
<div className="px-6 py-4 space-y-3">
{links.map(link => (
<a key={link.name} href={link.href} onClick={() => setOpen(false)} className="block py-2 text-lg hover:text-indigo-600">
{link.name}
</a>
))}


<div className="pt-2 border-t border-slate-300">
<a href="https://github.com/gregory-123-coder" target="_blank" rel="noreferrer" className="block py-2">GitHub</a>
<a href="https://www.linkedin.com/in/gregory-robert-7441512b5" target="_blank" rel="noreferrer" className="block py-2">LinkedIn</a>
</div>
</div>
</motion.div>
)}
</AnimatePresence>
</nav>
)
}