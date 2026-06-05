import { Link } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import { getCafes } from '../utils/db'

export default function Home() {
  const cafes = getCafes()

  return (
    <div className="min-h-screen bg-[#fefccf] pb-24">
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#f8f6c9] px-5 py-3 shadow-sm">
        <div>
          <p className="text-sm text-[#54433a]">다시 오신 걸 환영합니다</p>
          <h1 className="text-2xl font-bold text-[#6c2f00]">CafeLog</h1>
        </div>
        <Link
          to="/signup"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e1e1c9] text-xl hover:scale-105 transition-transform"
          title="마이페이지"
        >
          ☕
        </Link>
      </header>

      <main className="px-5 py-6">
        <section className="rounded-3xl bg-[#8b4513] p-6 text-white shadow-lg">
          <h2 className="text-3xl font-bold leading-tight">
            나에게 맞는 공부 카페를 찾아보세요.
          </h2>
          <p className="mt-3 text-sm text-[#ffdbc9]">
            학교 주변의 조용하고 분위기 좋은 카페를 추천해드립니다.
          </p>

          <Link
            to="/search"
            className="mt-5 block rounded-full bg-white px-5 py-3 text-center font-semibold text-[#6c2f00]"
          >
            카페 검색하기
          </Link>
        </section>

        <section className="mt-8">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#6c2f00]">인기 카페</h3>
              <p className="text-sm text-[#54433a]">학생들이 선호하는 카페</p>
            </div>
            <Link to="/search" className="text-sm font-semibold text-[#6c2f00]">
              전체 보기
            </Link>
          </div>

          <div className="space-y-4">
            {cafes.map((cafe) => (
              <Link
                key={cafe.id}
                to={`/cafe/${cafe.id}`}
                className="block overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <img
                  src={cafe.image}
                  alt={cafe.name}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex justify-between">
                    <h4 className="font-bold text-[#1d1d03]">{cafe.name}</h4>
                    <span className="text-sm font-semibold text-[#934b19]">
                      ★ {cafe.rating}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#54433a]">{cafe.address}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cafe.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#e1e1c9] px-3 py-1 text-xs text-[#54433a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}