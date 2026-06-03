import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import DetailPage from './pages/DetailPage'
import HomePage from './pages/HomePage'
import IdentifyPage from './pages/IdentifyPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="identify" element={<IdentifyPage />} />
          <Route path="flower/:id" element={<DetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
