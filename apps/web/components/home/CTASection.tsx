'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-12 sm:p-16 border border-primary/20 relative overflow-hidden"
        >
          {/* Glow background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />

          <div className="relative z-10">
            <div className="section-tag inline-flex mb-6">
              <Zap className="w-4 h-4 fill-current" />
              Free to start
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4 leading-tight">
              Ready to become a<br />
              <span className="gradient-text">C++ expert?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
              Join 50,000+ developers already mastering C++ on our platform. No credit card required.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/auth/register" className="btn-primary text-base px-10 py-3">
                Create Free Account
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/courses" className="btn-ghost text-base px-8 py-3">
                Browse Courses
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
