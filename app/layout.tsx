import './globals.css'
import { Montserrat } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SmoothScrollProvider from '@/components/layout/SmoothScrollProvider'

const mont = Montserrat({ subsets: ['latin'], variable: '--font-mont' })

export const metadata = {
  title: 'Kulvix | Intelligent Radar Systems',
  description: 'Cutting-edge radar and detection technology by Kulvix.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mont.variable}>
      <body>
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
