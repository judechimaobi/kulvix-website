'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, ChevronDown, AlignRight, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import CTAButton from '../widgets/CTAButton'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [showTyping, setShowTyping] = useState(false)
  const [typedText, setTypedText] = useState('')

  // detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // typing effect after logo appears
  useEffect(() => {
    if (scrolled) {
      // wait a bit for the logo animation to finish
      const logoTimeout = setTimeout(() => {
        setShowTyping(true)
      }, 1000)

      return () => clearTimeout(logoTimeout)
    } else {
      setShowTyping(false)
      setTypedText('')
    }
  }, [scrolled])

  // typing animation logic
  useEffect(() => {
    if (!showTyping) return

    const fullText = ' | Making Life Better'
    let i = 0
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1))
      i++
      if (i === fullText.length) clearInterval(interval)
    }, 70)

    return () => clearInterval(interval)
  }, [showTyping])

  const dropdownVariants = {
    hidden: { opacity: 0, y: -5 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Animated Logo */}
        <div className="relative flex items-center overflow-hidden">
          <div className="relative w-28 h-8 overflow-hidden">
            <AnimatePresence mode="wait">
              {!scrolled ? (
                <a
                  href="/"
                  className="relative block h-8 w-28"
                >
                  <motion.img
                    key="logo-light"
                    src="/logo-icon.png"
                    alt="Kulvix"
                    className="absolute h-8"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                  />
                </a>
              ) : (
                <a
                  href="/"
                  className="relative block h-8 w-28"
                >
                  <motion.img
                    key="logo-dark"
                    src="/logo-name.png"
                    alt="Kulvix"
                    className="absolute h-8"
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }} 
                    transition={{ duration: 0.5 }}
                  />
                </a>
              )}
            </AnimatePresence>
          </div>

          {/* Typing animation */}
          {showTyping && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="whitespace-nowrap text-sm font-medium text-gray-700 mt-2"
            >
              {typedText}
              {/* <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              >
                |
              </motion.span> */}
            </motion.span>
          )}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium">

          <div
            className="relative group cursor-pointer"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="flex items-center gap-1 hover:underline">
              <span>Solutions</span>
              <motion.div
                animate={{ rotate: activeDropdown === 'solutions' ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </div>

            <AnimatePresence>
              {activeDropdown === 'solutions' && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  transition={{ duration: 0.2 }}
                  className="absolute top-6 left-0 min-w-72 bg-white border border-gray-200 rounded-lg overflow-hidden"
                >
                  <Link href="/solutions/digital-transformation" className="block px-4 py-2 hover:bg-gray-100">Digital Transformation for Businesses</Link>
                  <Link href="/solutions/tech-education" className="block px-4 py-2 hover:bg-gray-100">Tech Education & Empowerment</Link>
                  <Link href="/solutions/smart-ecommerce" className="block px-4 py-2 hover:bg-gray-100">Smart Commerce & Logistics Solution</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="relative group cursor-pointer"
            onMouseEnter={() => setActiveDropdown('products')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="flex items-center gap-1 hover:underline">
              <span>Products</span>
              <motion.div
                animate={{ rotate: activeDropdown === 'products' ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </div>
            <AnimatePresence>
              {activeDropdown === 'products' && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  transition={{ duration: 0.2 }}
                  className="absolute top-6 left-0 min-w-64 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
                >
                  {[
                    {
                      title: "Restock App",
                      desc: "Smart commerce & logistics system",
                      href: "https://restock.kulvix.com",
                    },
                    {
                      title: "KUTA",
                      desc: "Upskill your workforce with real-world training",
                      href: "https://kulvix.com/services/tech-academy",
                    },
                    {
                      title: "Tech Services",
                      desc: "Custom software, digital platforms & integration",
                      href: "https://kulvix.com/services",
                    },
                  ].map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200 gap-5 items-center"
                    >
                      {/* Text */}
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-[11px] text-gray-500 leading-4">{item.desc}</p>
                      </div>
                      {/* External link icon */}
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
                </motion.div>

              )}
            </AnimatePresence>
          </div>

          <Link href="/about" className="hover:underline">About</Link>
          {/* <Link href="/contact" className="hover:underline">Contact</Link> */}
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
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
          {/* <Menu /> */}
          <AlignRight />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden px-6 py-6 pb-4 bg-white border-t border-gray-100"
          >
            <div className="flex flex-col gap-3">
          <div
            className="relative group cursor-pointer"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="flex items-center gap-1 hover:underline">
              <span>Solutions</span>
              <motion.div
                animate={{ rotate: activeDropdown === 'solutions' ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </div>

            <AnimatePresence>
              {activeDropdown === 'solutions' && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  transition={{ duration: 0.2 }}
                  className="absolute top-6 left-0 min-w-72 bg-white border border-gray-200 rounded-lg overflow-hidden z-50"
                >
                  <Link href="/solutions" className="block px-4 py-2 hover:bg-gray-100">Digital Transformation for Businesses</Link>
                  <Link href="/solutions" className="block px-4 py-2 hover:bg-gray-100">Smart Commerce & Logistics Solution</Link>
                  <Link href="/solutions" className="block px-4 py-2 hover:bg-gray-100">Tech Empowerment & Workforce Upskilling</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="relative group cursor-pointer"
            onMouseEnter={() => setActiveDropdown('products')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="flex items-center gap-1 hover:underline">
              <span>Products</span>
              <motion.div
                animate={{ rotate: activeDropdown === 'products' ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </div>
            <AnimatePresence>
              {activeDropdown === 'products' && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  transition={{ duration: 0.2 }}
                  className="absolute top-6 left-0 min-w-64 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
                >
                  {[
                    {
                      title: "Restock App",
                      desc: "Smart commerce & logistics system",
                      href: "https://restock.kulvix.com",
                    },
                    {
                      title: "KUTA",
                      desc: "Upskill your workforce with real-world training",
                      href: "https://kulvix.com/services/tech-academy",
                    },
                    {
                      title: "Tech Services",
                      desc: "Custom software, digital platforms & integration",
                      href: "https://kulvix.com/services",
                    },
                  ].map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200 gap-5 items-center"
                    >
                      {/* Text */}
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-[11px] text-gray-500 leading-4">{item.desc}</p>
                      </div>
                      {/* External link icon */}
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
                </motion.div>

              )}
            </AnimatePresence>
          </div>










              <Link href="/about" onClick={() => setOpen(false)}>About</Link>
              {/* <Link href="/blog" onClick={() => setOpen(false)}>Blog</Link> */}
              {/* <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link> */}
              {/* <Link href="/academy" onClick={() => setOpen(false)}>KUTA</Link> */}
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
