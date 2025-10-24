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


// 'use client'
// import { motion, AnimatePresence } from 'framer-motion'
// import Link from 'next/link'
// import { useState } from 'react'
// import { ChevronDown, ArrowUpRight } from 'lucide-react'

// export default function ButtonGroup() {
//   const [open, setOpen] = useState(false)

//   return (
// 				// CTA BUTTON WITH DROPDOWN
// 				<div className="relative inline-block bg-black rounded-full overflow-visible transition-all duration-300 p-0 m-0 text-white overflow-visible">
// 					{/* Main Button */}
// 					<Link
// 						href="https://restock.kulvix.com"
// 						className="inline-flex items-center justify-between px-6 py-4 rounded-l-full font-medium text-sm hover:text-white transition-all duration-300 m-0 border-r-1 border-r-gray-700">
// 							<span>Try Restock</span>
// 					</Link>
					
// 					<div
// 						className="inline-flex items-center justify-between px-6 py-4 rounded-r-full font-medium text-sm hover:text-white transition-all duration-300 m-0 group z-50"
// 						onMouseEnter={() => setOpen(true)}
// 						onMouseLeave={() => setOpen(false)}
// 					>
// 						<ChevronDown
// 							className={`w-4 h-4 transition-transform duration-300 text-white ${
// 								open ? 'rotate-180' : ''
// 							}`}
// 						/>
// 						{/* Dropdown Menu */}
// 						<AnimatePresence>
// 							{open && (
// 								<motion.div
//                   initial="hidden"
//                   animate="visible"
//                   exit="hidden"
//                   // variants={dropdownVariants}
//                   transition={{ duration: 0.2 }}
//                   className="absolute top-14 right-0 min-w-64 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
//                 >
//                   {[
//                     {
//                       title: "Restock App",
//                       href: "https://restock.kulvix.com",
//                     },
//                     {
//                       title: "Apply for KUTA",
//                       href: "https://kulvix.com/services/tech-academy",
//                     },
// 										{
//                       title: "Contact sales",
//                       href: "/contact",
//                     },
// 										{
//                       title: "Work with us",
//                       href: "https://jobs.kulvix.com/",
//                     },
//                   ].map((item) => (
//                     <Link
//                       key={item.title}
//                       href={item.href}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-200 gap-5 items-center"
//                     >
//                       {/* Text */}
//                       <div>
//                         <p className="font-medium text-gray-900">{item.title}</p>
//                       </div>
//                       {/* External link icon */}
//                       <ArrowUpRight size={16} className="text-gray-900" />
//                     </Link>
//                   ))}
//                 </motion.div>
// 							)}
// 						</AnimatePresence>
// 					</div>
// 				</div>
//   )
// }
