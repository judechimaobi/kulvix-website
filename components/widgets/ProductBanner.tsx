'use client'

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import CTAButton from "./CTAButton";

export default function ProductBanner() {
  return (
    <section className="relative bg-amber-50 py-16 px-6 lg:px-16 rounded-2xl overflow-hidden m-8 lg:m-16 mb-24 lg:mb-32 mt-0 lg:mt-8">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-white opacity-70 pointer-events-none" />

      <div className="relative grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Kulvix Tech Academy
          </h2>
          <p className="text-gray-600 text-lg mb-6 max-w-xl">
            Introducing the best platform to get industry-relevant tech skills.
          </p>

					<CTAButton label="Read more" href="https://kulvix.com/services/tech-academy" external />

        </motion.div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            Learn more
          </h3>

          {[
            {
              title: "Learn coding with real-world projects",
              href: "https://anthropic.com/news/context-management",
            },
            {
              title: "Get introduced to web3 and blockchain",
              href: "https://anthropic.com/news/enabling-claude-code-to-work-more-autonomously",
            },
            {
              title: "Acquired creative design skills",
              href: "https://www.anthropic.com/claude/sonnet",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between border-b border-gray-200 pb-3 group"
            >
              <Link
                href={item.href}
                target="_blank"
                className="text-gray-800 font-medium hover:text-gray-900 transition"
              >
                {item.title}
              </Link>
              <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-gray-800 transition" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
