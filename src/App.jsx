import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import DreFinanceiro from './pages/DreFinanceiro/DreFinanceiro.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/drefinanceiro" element={<DreFinanceiro />} />
      </Routes>
    </BrowserRouter>
  )
}
