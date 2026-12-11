import { Outlet } from 'react-router-dom'
import Header from '@/components/Header/Header'
import Faq from '@/components/Faq/Faq'
import Footer from '@/components/Footer/Footer'
import ScrollManager from '@/components/ScrollManager/ScrollManager'

/** Спільне для "/" і "/products": Header, Faq, Footer */
export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
