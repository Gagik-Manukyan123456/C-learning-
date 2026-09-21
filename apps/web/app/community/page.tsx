'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Users, TrendingUp } from 'lucide-react';

const TOPICS = [
  { title: 'Best practices for memory management?', replies: 24, author: 'dev_cpp' },
  { title: 'STL vs custom containers — when to use what?', replies: 18, author: 'priya_codes' },
  { title: 'Help: segmentation fault in pointer arithmetic', replies: 31, author: 'newbie2024' },
  { title: 'C++20 features worth learning first?', replies: 42, author: 'modern_cpp' },
];

export default function CommunityPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="section-tag inline-flex mb-3">Community</div>
          <h1 className="text-4xl font-black mb-2">C++ Forum</h1>
          <p className="text-gray-400">Ask questions, share solutions, and learn together.</p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { icon: Users, label: 'Members', value: '50K+' },
            { icon: MessageSquare, label: 'Discussions', value: '12K+' },
            { icon: TrendingUp, label: 'Active Today', value: '340' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass rounded-xl p-4 border border-white/5 text-center">
              <Icon className="w-5 h-5 text-primary-light mx-auto mb-2" />
              <p className="text-xl font-black">{value}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl border border-white/5 divide-y divide-white/5">
          {TOPICS.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between px-5 py-4 hover:bg-white/3 transition-all cursor-pointer"
            >
              <div>
                <p className="text-sm font-medium text-gray-200">{t.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">by @{t.author}</p>
              </div>
              <span className="text-xs text-gray-600 shrink-0 ml-4">{t.replies} replies</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
