'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown, ArrowUpRight } from 'lucide-react'

interface DropdownItem {
  title: string
  href: string
  external?: boolean
}

interface CTAButtonProps {
  label: string
  href?: string
  dropdownItems?: DropdownItem[]
  external?: boolean
}

export default function CTAButton({
  label,
  href,
  dropdownItems,
  external = false,
}: CTAButtonProps) {
  const [open, setOpen] = useState(false)
  const hasDropdown = dropdownItems && dropdownItems.length > 0

  return (
    <div
      className="relative inline-block bg-black rounded-full text-white transition-all duration-300 overflow-visible"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Main Button */}
      {href ? (
        <Link
          href={href}
          target={external ? '_blank' : '_self'}
          rel={external ? 'noopener noreferrer' : undefined}
          className={`inline-flex items-center justify-between px-6 py-4 font-medium text-sm transition-all duration-300 ${
            hasDropdown ? 'rounded-l-full border-r border-gray-700' : 'rounded-full'
          }`}
        >
          <span>{label}</span>
          {!hasDropdown && external && <ArrowUpRight size={16} className="ml-2 text-white" />}
        </Link>
      ) : (
        <button
          className={`inline-flex items-center justify-between px-6 py-4 font-medium text-sm transition-all duration-300 ${
            hasDropdown ? 'rounded-l-full border-r border-gray-700' : 'rounded-full'
          }`}
        >
          {label}
        </button>
      )}

      {/* Dropdown toggle (if applicable) */}
      {hasDropdown && (
        <div className="inline-flex items-center justify-between px-6 py-4 rounded-r-full cursor-pointer">
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 text-white ${
              open ? 'rotate-180' : ''
            }`}
          />
        </div>
      )}

      {/* Dropdown menu */}
      <AnimatePresence>
        {hasDropdown && open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="absolute top-14 right-0 min-w-64 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
          >
            {dropdownItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                target={item.external ? '_blank' : '_self'}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200"
              >
                <p className="font-medium text-gray-900">{item.title}</p>
                {item.external && <ArrowUpRight size={16} className="text-gray-900" />}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
