import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from '@/components/Layout/Layout'
import ModalProvider from '@/components/Modal/ModalProvider'
import HomePage from '@/pages/HomePage/HomePage'
import ProductsPage from '@/pages/ProductsPage/ProductsPage'

const App = () => {
  return (
    <ModalProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ModalProvider>
  )
}

export default App
