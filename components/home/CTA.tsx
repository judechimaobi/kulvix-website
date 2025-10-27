'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import CTAButton from '../widgets/CTAButton'

export default function CTA() {
  const [open, setOpen] = useState(false)

  return (
    <section className="relative py-20 flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
  {/* Blurry gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] bg-[#ff9900]/30 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-[140px]" />
      </div>

      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 md:px-10 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-xl rounded-3xl text-center flex-col gap-5"
        >
          <motion.h3
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-gray-950"
          >
            Try out <span className="underline">Restock App</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed mb-5"
          >
            Experience the power of our innovative grocery ecommerce solution and see how Restock App can make your life better.
          </motion.p>

          <CTAButton
            label="Try Restock"
            href="https://restock.kulvix.com"
            external
            dropdownItems={[
              { title: 'Restock App', href: 'https://restock.kulvix.com', external: true },
              { title: 'Apply for KUTA', href: 'https://kulvix.com/services/tech-academy', external: true },
              // { title: 'Contact Sales', href: '/contact' },
              { title: 'Work with Us', href: 'https://jobs.kulvix.com', external: true },
            ]}
          />
        </motion.div>
      </div>
    </section>
  )
}
