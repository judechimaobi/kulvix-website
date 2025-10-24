'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Lottie from 'lottie-react'
import web2Animation from '@/public/web2.json'
import ProductBanner from '../widgets/ProductBanner'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100"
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
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-16 items-center">
            {/* Left content */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8 text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight lg:leading-snug lg:tracking-tighter text-gray-900"
              >
                Tech{" "}
                <span className="underline hover:opacity-50 transition duration-300 cursor-pointer">
                  Products
                </span>{" "}
                and{" "}
                <span className="underline hover:opacity-50 transition duration-300 cursor-pointer">
                  Solutions
                </span>{" "}
                that make life better.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="text-gray-700 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                We create impactful tech solutions that empower individuals and
                businesses to thrive.
              </motion.p>
            </div>

            {/* Lottie Animation */}
            <div className="flex justify-center lg:justify-end mt-12 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="w-full max-w-xs sm:max-w-sm md:max-w-md h-56 sm:h-64 md:h-80 rounded-2xl flex items-center justify-center"
              >
                <Lottie
                  animationData={web2Animation}
                  loop={true}
                  autoplay={true}
                  className="h-72 sm:h-56 md:h-72 w-auto"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      <ProductBanner />
    </section>
  )
}
