'use client'
import { motion } from 'framer-motion'
import React, { ReactNode } from 'react'

interface FloatingElement {
  id: string
  component: ReactNode
  position: 'top-right' | 'bottom-left' | 'center'
  animation?: {
    yRange: [number, number]
    xRange: [number, number]
    duration: number
    delay: number
  }
  className?: string
}

interface HeroProps {
  title: ReactNode
  titleAlignment?: 'left' | 'center' | 'right'
  description?: string
  badgeText?: string
  primaryButtonLabel?: string
  primaryButtonHref?: string
  primaryButtonExternal?: boolean
  secondaryButtonLabel?: string
  secondaryButtonHref?: string
  secondaryButtonExternal?: boolean
  floatingElements?: FloatingElement[]
  leftContent?: ReactNode
  customCtaButton?: ReactNode
  onPrimaryClick?: () => void
  onSecondaryClick?: () => void
}

const defaultFloatingElements: FloatingElement[] = [
  {
    id: 'main-card',
    component: (
      <div className="space-y-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff9900] to-orange-600" />
        <div className="space-y-3">
          <div className="h-3 w-24 rounded bg-gray-900" />
          <div className="h-2 w-32 rounded bg-gray-300" />
          <div className="h-2 w-28 rounded bg-gray-300" />
        </div>
      </div>
    ),
    position: 'center',
    animation: { yRange: [0, -20], xRange: [0, 0], duration: 4, delay: 0 },
    className: 'absolute inset-0 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 p-8 shadow-2xl',
  },
  {
    id: 'card-1',
    component: (
      <div className="space-y-2">
        <div className="h-2 w-16 rounded bg-[#ff9900]" />
        <div className="h-2 w-20 rounded bg-gray-300" />
      </div>
    ),
    position: 'top-right',
    animation: { yRange: [20, 0], xRange: [0, 15], duration: 5, delay: 0.5 },
    className: 'absolute -top-8 -right-12 w-40 h-20 rounded-xl bg-white border border-gray-200 shadow-xl p-4',
  },
  {
    id: 'card-2',
    component: (
      <div className="space-y-2">
        <div className="h-2 w-14 rounded bg-[#ff9900]" />
        <div className="h-2 w-18 rounded bg-gray-300" />
      </div>
    ),
    position: 'bottom-left',
    animation: { yRange: [-20, 0], xRange: [0, -15], duration: 5, delay: 1 },
    className: 'absolute -bottom-4 -left-8 w-36 h-32 rounded-xl bg-gradient-to-br from-orange-50 to-yellow-50 border border-gray-200 shadow-lg p-4',
  },
]

export default function SolutionHero({
  title,
  titleAlignment = 'left',
  description,
  badgeText = 'Now available online',
  primaryButtonLabel = 'Get Started',
  primaryButtonHref = '#',
  primaryButtonExternal = false,
  secondaryButtonLabel,
  secondaryButtonHref,
  secondaryButtonExternal = false,
  floatingElements = defaultFloatingElements,
  leftContent,
  customCtaButton,
  onPrimaryClick,
  onSecondaryClick,
}: HeroProps) {
  const titleAlignmentClasses = {
    left: '',
    center: 'text-center',
    right: 'text-right',
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Blurry gradient background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-20 w-[400px] h-[400px] bg-[#ff9900]/30 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 md:px-10 py-20 md:py-32 lg:py-20">
        {/* Full width title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className={`text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-gray-900 lg:mb-20 py-10 ${titleAlignmentClasses[titleAlignment]}`}
        >
          {title}
        </motion.h1>

        {/* Two column layout with animation on left, content on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Animation or Custom Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
            className="relative h-96 flex items-center justify-center lg:justify-start"
          >
            {leftContent ? (
              leftContent
            ) : (
              <div className="relative w-full max-w-sm aspect-square">
                {floatingElements.map((element) => (
                  <motion.div
                    key={element.id}
                    animate={{
                      y: element.animation
                        ? [element.animation.yRange[0], element.animation.yRange[1], element.animation.yRange[0]]
                        : 0,
                      x: element.animation
                        ? [element.animation.xRange[0], element.animation.xRange[1], element.animation.xRange[0]]
                        : 0,
                    }}
                    transition={{
                      duration: element.animation?.duration || 4,
                      repeat: Infinity,
                      delay: element.animation?.delay || 0,
                    }}
                    className={element.className}
                  >
                    {element.component}
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right - Description and buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
            className="space-y-8 flex flex-col justify-start"
          >
            <div className="space-y-6">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff9900]" />
                <span className="text-sm font-medium text-gray-700">{badgeText}</span>
              </motion.div>

              {/* Description */}
              {description && (
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-lg md:text-lg text-gray-700 leading-relaxed"
                >
                  {description}
                </motion.p>
              )}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              {customCtaButton ? (
                customCtaButton
              ) : (
                <>
                  <button
                    // onClick={onPrimaryClick}
                    onClick={(e) => {
                      if (!primaryButtonExternal) e.preventDefault()
                      onPrimaryClick?.()
                    }}
                    className="px-8 py-4 bg-[#ff9900] text-white rounded-lg font-semibold hover:bg-[#e68a00] transition-colors duration-200 shadow-lg hover:shadow-xl"
                  >
                    <a
                      href={primaryButtonHref}
                      target={primaryButtonExternal ? '_blank' : undefined}
                      rel={primaryButtonExternal ? 'noopener noreferrer' : undefined}
                      className="block"
                    >
                      {primaryButtonLabel}
                    </a>
                  </button>

                  {secondaryButtonLabel && (
                    <button
                      onClick={onSecondaryClick}
                      className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
                    >
                      <a
                        href={secondaryButtonHref}
                        target={secondaryButtonExternal ? '_blank' : undefined}
                        rel={secondaryButtonExternal ? 'noopener noreferrer' : undefined}
                        className="block"
                      >
                        {secondaryButtonLabel}
                      </a>
                    </button>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}