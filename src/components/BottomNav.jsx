import { Link, useLocation } from 'react-router-dom'
import { Home, Search, Heart, User } from 'lucide-react'

export default function BottomNav() {
  const { pathname } = useLocation()

const navs = [
  { to: '/', label: '홈', icon: Home },
  { to: '/search', label: '검색', icon: Search },
  { to: '/register-cafe', label: '등록', icon: Heart },
  { to: '/signup', label: '마이페이지', icon: User },
]

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 flex w-full max-w-[430px] -translate-x-1/2 justify-around border-t border-[#dac2b6] bg-white px-2 py-3">
      {navs.map((item) => {
        const Icon = item.icon
        const active = pathname === item.to

        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center gap-1 text-xs ${
              active ? 'text-[#6c2f00]' : 'text-[#877369]'
            }`}
          >
            <Icon size={22} />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}