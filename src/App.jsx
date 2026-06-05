import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Search from './pages/Search'
import CafeDetail from './pages/CafeDetail'
import WriteReview from './pages/WriteReview'
import RegisterCafe from './pages/RegisterCafe'
import MenuManagement from './pages/MenuManagement'
import SignUp from './pages/SignUp'

export default function App() {
  return (
    <div className="mx-auto min-h-screen max-w-[430px] bg-[#fefccf]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/cafe/:id" element={<CafeDetail />} />
        <Route path="/review" element={<WriteReview />} />
        <Route path="/register-cafe" element={<RegisterCafe />} />
        <Route path="/menu" element={<MenuManagement />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </div>
  )
}