'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Alex Müller',
    role: 'Software Engineer @ Microsoft',
    body: 'CppMaster completely transformed how I think about memory management. The interactive compiler and step-by-step exercises made it click instantly.',
    avatar: 'AM',
    rating: 5,
  },
  {
    name: 'Priya Singh',
    role: 'CS Student, IIT',
    body: 'The structured roadmap and AI assistant saved me weeks of confusion. I passed my data structures exam with flying colors thanks to this platform.',
    avatar: 'PS',
    rating: 5,
  },
  {
    name: 'Omar Hassan',
    role: 'Game Developer',
    body: 'Finally a platform that takes C++ seriously. The advanced topics like move semantics and template meta-programming are explained better than any textbook.',
    avatar: 'OH',
    rating: 5,
  },
];

const COLORS = ['from-primary to-indigo-400', 'from-accent to-cyan-300', 'from-accent-pink to-rose-400'];

export function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-tag inline-flex mb-4">Testimonials</div>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Loved by <span className="gradient-text">developers</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ name, role, body, avatar, rating }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass rounded-2xl p-6 border border-white/5 flex flex-col gap-4"
            >
              <Quote className="w-6 h-6 text-primary/40" />
              <p className="text-gray-400 text-sm leading-relaxed">{body}</p>
              <div className="flex items-center gap-1 mt-auto">
                {Array.from({ length: rating }).map((_, s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${COLORS[i]} flex items-center justify-center text-xs font-bold text-white`}
                >
                  {avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{name}</p>
                  <p className="text-xs text-gray-500">{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
