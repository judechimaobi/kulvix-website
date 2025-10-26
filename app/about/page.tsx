
import Hero from '@/components/about/Hero';
import Image from 'next/image';
import { coreValues } from '@/components/about/Values';


export default function About() {
  return (
    <>
      <Hero />  
      <main className="mx-auto">
        {/* Purpose Section */}
        <section className="py-32 grid grid-cols-1 md:grid-cols-3 gap-12 bg-[#000000] items-start  px-4 sm:px-6 lg:px-8 text-white">
          {/* Left column - Title */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">
              Our Purpose
            </h2>
          </div>

          {/* Right column - Subtitle + Grid items */}
          <div className="space-y-8 md:col-span-2">
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
              We believe technology will have a vast impact on the world. Our mission is
              to build systems that people can rely on and to explore the opportunities
              and risks ahead.
            </p>

            {/* Inner grid of 4 items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-medium">Reliability</h3>
                <p className="text-gray-500">
                  Creating systems that work consistently and transparently.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium">Interpretability</h3>
                <p className="text-gray-500">
                  Ensuring our models can be understood and trusted by people.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium">Safety</h3>
                <p className="text-gray-500">
                  Minimizing risks while maximizing positive global impact.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium">Sustainability</h3>
                <p className="text-gray-500">
                  Building technology that benefits people and the planet long-term.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 grid grid-cols-1 md:grid-cols-3 gap-12 items-start  px-4 sm:px-6 lg:px-8">
          {/* Left column - Title */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">
              Our Team
            </h2>
          </div>

          {/* Right column - Subtitle + Grid items */}
          <div className="space-y-8 md:col-span-2">
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
              We’re a diverse group of researchers, engineers, designers, and operators 
              working together to build technology that serves humanity.
            </p>

            {/* Team grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10">
              <div className=" items-center space-y-3">
                <img
                  src="/images/dev.jpg"
                  alt="Dev team"
                  className="w-[100%] h-48 object-cover rounded-xl border border-gray-100"
                />
                <div>
                  <h3 className="text-lg font-medium">Dev team</h3>
                  <p className="text-gray-600 text-sm">The dev team is in charge of development.</p>
                </div>
              </div>

              <div className=" items-center space-y-3">
                <img
                  src="/images/kuta.jpg"
                  alt="KUTA team"
                  className="w-[100%] h-48 object-cover rounded-xl border border-gray-100"
                />
                <div>
                  <h3 className="text-lg font-medium">KUTA team</h3>
                  <p className="text-gray-600 text-sm">The dev team is in charge of development.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-32 grid grid-cols-1 md:grid-cols-3 gap-12 bg-[#000000] items-start  px-4 sm:px-6 lg:px-8 text-white">
          {/* Left column - Title */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">
              PL-VERDICT
            </h2>
            <span className="text-3xl md:text-xl font-medium text-orange-500 text-transform: uppercase">
              Our Core Values
            </span>
          </div>

          {/* Right column - Subtitle + Grid items */}
          <div className="space-y-8 md:col-span-2">
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
              We believe technology will have a vast impact on the world. Our mission is
              to build systems that people can rely on and to explore the opportunities
              and risks ahead.
            </p>

            {/* Inner grid of 4 items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {
                coreValues.map((value) => (
                  <div key={value.index} className='space-y-2'>
                    <span className="font-bold text-6xl text-[#ff9900] 
                    absolute -ml-5 -mt-4 opacity-10 select-none
                    ">
                      {value.index}
                    </span>
                    <h3 className="text-lg font-medium">{value.title}</h3>
                    <p className="text-gray-500">
                      {value.desc}
                    </p>
                  </div>
                ))
              }
              {/* <div className='space-y-2'>
                <span className="font-bold text-xl">01</span>
                <h3 className="text-lg font-medium">Reliability</h3>
                <p className="text-gray-500">
                  Creating systems that work consistently and transparently.
                </p>
              </div> */}
            </div>
          </div>
        </section>


      </main>
    </>
    
  )
}
