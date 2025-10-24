'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface PartnersCarouselProps {
  logos: { src: string; alt: string }[]
  speed?: number // control scroll speed (lower = faster)
  reverse?: boolean
}

export default function PartnersCarousel({
  logos,
  speed = 30,
  reverse = false,
}: PartnersCarouselProps) {
  // Duplicate the logos to create seamless looping
  const scrollingLogos = [...logos, ...logos]

  return (
    <div className="relative w-full overflow-hidden py-10 bg-white dark:bg-black">
      <motion.div
        className="flex gap-10 whitespace-nowrap"
        animate={{
          x: reverse ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: 'linear',
        }}
      >
        {scrollingLogos.map((logo, index) => (
          <div
            key={index}
            className="flex-shrink-0 flex items-center justify-center w-36 sm:w-44 md:w-52 opacity-80 hover:opacity-100 transition-opacity"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={160}
              height={60}
              className="object-contain w-full h-auto"
            />
          </div>
        ))}
      </motion.div>

      {/* Fade edges for visual polish */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white dark:from-black to-transparent"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white dark:from-black to-transparent"></div>
    </div>
  )
}
