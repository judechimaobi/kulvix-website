import { ArrowUpRight, Cpu, Activity, Layers } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'

export default function Solutions() {
  const items = [
    {
      title: 'Digital Transformation for Businesses',
      desc: 'We help brands move online — from strategy to branding, website design, and software systems — creating digital experiences that drive growth.',
      icon: Cpu,
    },
    {
      title: 'Smart Commerce & Logistics Solution',
      desc: 'Using the Restock App and supporting infrastructure, we provide businesses with a complete sales, delivery, and customer management system.',
      icon: Activity,
    },
    {
      title: 'Tech Empowerment & Workforce Upskilling',
      desc: 'Through Kulvix Tech Academy, we partner with organizations, schools, and communities to train teams and individuals in software development, design, and digital marketing.',
      icon: Layers,
    },
  ]

  return (
    <section className="relative py-20 min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black text-gray-100 overflow-hidden">
      {/* Ambient blurry lights */}
      <div className="absolute top-50 -right-50 w-[500px] h-[500px] bg-[#ff9900]/20 rounded-full blur-[160px]" />
      <div className="absolute -top-30 left-0 w-[500px] h-[500px] bg-white/30 rounded-full blur-[180px]" />

      <div className="relative max-w-6xl mx-auto px-6 z-10">
        <h3 className="text-3xl font-semibold mb-14 text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500">
          Solutions
        </h3>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {items.map((it) => {
            const Icon = it.icon
            return (
              <FadeIn
                key={it.title}
                className="relative p-10 rounded-3xl border border-white/10 
                  bg-white/10 backdrop-blur-xl 
                  transition-all duration-500 ease-out 
                  flex flex-col justify-between gap-10"
              >
                {/* Icon */}
                <div className="text-gray-300">
                  <Icon size={48} strokeWidth={1.5} />
                </div>

                {/* Title & description */}
                <div className="flex flex-col gap-5">
                  <h4 className="text-xl font-bold text-white">{it.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{it.desc}</p>
                </div>

                {/* Arrow button */}
                <div className="flex justify-end">
                  <div className="w-11 h-11 rounded-full bg-[#ff9900]/90 flex items-center justify-center text-black 
                    hover:scale-110 transition-transform duration-300 cursor-pointer">
                    <ArrowUpRight size={20} strokeWidth={2} />
                  </div>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
