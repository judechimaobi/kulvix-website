'use client'
import CTAButton from '@/components/widgets/CTAButton'
import { motion } from 'framer-motion'
import SolutionHero from './SolutionHero'

export default function Hero() {
  return (
    <SolutionHero
      title={<>Transform Your Business<br />for the Digital Future</>}
      description="Unlock efficiency, automation, and growth..."
      badgeText="Now available online"
      primaryButtonLabel="Learn more"
      primaryButtonHref="/services"
      // floatingElements={customElements}
      // leftContent={<YourCustomComponent />}
    />

    // <Hero
    //   title={<>Transform Your Business<br />for the Digital Future</>}
    //   description="Unlock efficiency, automation, and growth..."
    //   badgeText="Now available online"
    //   primaryButtonLabel="Learn more"
    //   primaryButtonHref="/services"
    //   floatingElements={customElements}
    //   leftContent={<YourCustomComponent />}
    // />
    // <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
    //   {/* Blurry gradient background effect */}
    //   <div className="absolute inset-0 overflow-hidden">
    //     <div className="absolute -top-40 -left-20 w-[400px] h-[400px] bg-[#ff9900]/30 rounded-full blur-[120px]" />
    //     <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-[140px]" />
    //   </div>

    //   <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 md:px-10 py-20 md:py-32 lg:py-20">
    //     {/* Full width title */}
    //     <motion.h1
    //       initial={{ opacity: 0, y: 20 }}
    //       animate={{ opacity: 1, y: 0 }}
    //       transition={{ delay: 0.2, duration: 0.7 }}
    //       className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-gray-900 lg:mb-20 py-10"
    //     >
    //       <span className="transition duration-300">
    //         Transform Your Business
    //       </span>{" "}
    //       <br />
    //       <span className="block text-right">
    //         for the Digital Future
    //       </span>

    //     </motion.h1>

    //     {/* Two column layout with animation on left, content on right */}
    //     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
    //       {/* Left - Animation */}
    //       <motion.div
    //         initial={{ opacity: 0, x: -20 }}
    //         animate={{ opacity: 1, x: 0 }}
    //         transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
    //         className="relative h-96 flex items-center justify-center lg:justify-start"
    //       >
    //         {/* Floating card elements */}
    //         <div className="relative w-full max-w-sm aspect-square">
    //           {/* Main card */}
    //           <motion.div
    //             animate={{ y: [0, -20, 0] }}
    //             transition={{ duration: 4, repeat: Infinity }}
    //             className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 p-8 shadow-2xl"
    //           >
    //             <div className="space-y-4">
    //               <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff9900] to-orange-600" />
    //               <div className="space-y-3">
    //                 <div className="h-3 w-24 rounded bg-gray-900" />
    //                 <div className="h-2 w-32 rounded bg-gray-300" />
    //                 <div className="h-2 w-28 rounded bg-gray-300" />
    //               </div>
    //             </div>
    //           </motion.div>

    //           {/* Floating accent card 1 */}
    //           <motion.div
    //             animate={{ y: [20, 0, 20], x: [0, 15, 0] }}
    //             transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
    //             className="absolute -top-8 -right-12 w-40 h-20 rounded-xl bg-white border border-gray-200 shadow-xl p-4"
    //           >
    //             <div className="space-y-2">
    //               <div className="h-2 w-16 rounded bg-[#ff9900]" />
    //               <div className="h-2 w-20 rounded bg-gray-300" />
    //             </div>
    //           </motion.div>

    //           {/* Floating accent card 2 */}
    //           <motion.div
    //             animate={{ y: [-20, 0, -20], x: [0, -15, 0] }}
    //             transition={{ duration: 5, repeat: Infinity, delay: 1 }}
    //             className="absolute -bottom-4 -left-8 w-36 h-32 rounded-xl bg-gradient-to-br from-orange-50 to-yellow-50 border border-gray-200 shadow-lg p-4"
    //           >
    //             <div className="space-y-2">
    //               <div className="h-2 w-14 rounded bg-[#ff9900]" />
    //               <div className="h-2 w-18 rounded bg-gray-300" />
    //             </div>
    //           </motion.div>
    //         </div>
    //       </motion.div>

    //       {/* Right - Description and buttons */}
    //       <motion.div
    //         initial={{ opacity: 0, x: 20 }}
    //         animate={{ opacity: 1, x: 0 }}
    //         transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
    //         className="space-y-8 flex flex-col justify-start"
    //       >
    //         <div className="space-y-6">
    //           {/* Badge */}
    //           <motion.div
    //             initial={{ opacity: 0, y: 10 }}
    //             animate={{ opacity: 1, y: 0 }}
    //             transition={{ delay: 0.1, duration: 0.6 }}
    //             className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm w-fit"
    //           >
    //             <span className="w-2 h-2 rounded-full bg-[#ff9900]" />
    //             <span className="text-sm font-medium text-gray-700">Now available online</span>
    //           </motion.div>

    //           {/* Description */}
    //           <motion.p
    //             initial={{ opacity: 0, y: 15 }}
    //             animate={{ opacity: 1, y: 0 }}
    //             transition={{ delay: 0.3, duration: 0.6 }}
    //             className="text-lg md:text-lg text-gray-700 leading-relaxed"
    //           >
    //             Unlock efficiency, automation, and growth through tailored digital solutions.
    //           </motion.p>
    //         </div>

    //         {/* CTA Buttons */}
    //         <motion.div
    //           initial={{ opacity: 0, y: 20 }}
    //           animate={{ opacity: 1, y: 0 }}
    //           transition={{ delay: 0.4, duration: 0.6 }}
    //           className="flex flex-col sm:flex-row gap-4 pt-4"
    //         >
    //         <CTAButton
    //           label="Learn more"
    //           href="https://services.kulvix.com"
    //           external
    //         />

    //         </motion.div>
    //       </motion.div>
    //     </div>
    //   </div>
    // </section>
  )
}