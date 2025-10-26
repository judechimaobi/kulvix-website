'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import CTAButton from '../widgets/CTAButton'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 justify-center flex"
    >
      {/* Blurry gradient background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-20 w-[400px] h-[400px] bg-[#ff9900]/30 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-10 py-16 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          // className="backdrop-blur-xl bg-white/40 border border-white/30 rounded-3xl p-8 sm:p-12 md:p-16"
          className="backdrop-blur-xl rounded-3xl"
        >
          <div className="space-y-6 md:space-y-8 text-center lg:text-center">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight lg:leading-snug lg:tracking-tighter text-gray-900 max-w-5xl mx-auto text-center flex justify-center"
            >
              {/* We solve real life problems with Technology. */}
              We empower individuals & businesses
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-gray-700 text-base sm:text-lg mx-auto lg:mx-0 leading-relaxed"
            >
              We create impactful tech solutions that empower individuals and
              businesses to thrive.
            </motion.p>


            <CTAButton
              label="Get in Touch"
              href= "/contact"
              external = {false}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
