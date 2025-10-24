'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Lottie from 'lottie-react'
import web2Animation from '@/public/web2.json'

export default function Mission() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100"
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
          <div className="grid lg:grid-cols-3 gap-4 lg:gap-2">
            {/* Left content (2/3 width) */}
            <div className="lg:col-span-1 space-y-6 md:space-y-8 text-left lg:text-left">
              <motion.h3
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-4xl md:text-4xl lg:text-4xl font-bold leading-[1.1] tracking-tight text-gray-900"
              >
                At Kulvix, we build innovative <span className="text-[#ff9900]">tech</span> that matters.
              </motion.h3>
            </div>

            {/* Right content (1/3 width) */}
            <div className="lg:col-span-2 flex justify-center lg:justify-end mt-10 lg:mt-0 border-l-0 sm:pl-0  border-l border-gray-500 pr-0 lg:pr-6 ">
              {/* Replace this with your Lottie animation */}
              <motion.p
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-gray-700 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                We create impactful tech solutions that empower individuals and businesses to thrive — 
                from intelligent systems to scalable digital platforms that make life better.
                <br /><br />
                We create impactful tech solutions that empower individuals and businesses to thrive — 
                from intelligent systems to scalable digital platforms that make life better. 
                <br /><br />
                We create impactful tech solutions that empower individuals and businesses to thrive — 
                from intelligent systems to scalable digital platforms that make life better.
              </motion.p>
              
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
