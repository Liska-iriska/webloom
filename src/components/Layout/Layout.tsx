import { Outlet } from 'react-router-dom'
import Header from '@/components/Header/Header'
import Faq from '@/components/Faq/Faq'
import Footer from '@/components/Footer/Footer'
import ScrollManager from '@/components/ScrollManager/ScrollManager'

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
