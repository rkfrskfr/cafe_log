import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search as SearchIcon, Heart } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import { getCafes, toggleBookmark, getBookmarks } from '../utils/db'

export default function Search() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)
  const [bookmarks, setBookmarks] = useState(getBookmarks())

  const allCafes = getCafes()

  const handleBookmark = (e, cafeId) => {
    e.preventDefault()
    e.stopPropagation()
    toggleBookmark(cafeId)
    setBookmarks(getBookmarks())
  }

  const filteredCafes = allCafes.filter((cafe) => {
    const matchesSearch =
      cafe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cafe.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cafe.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesTag = !selectedTag || cafe.tags.includes(selectedTag)

    return matchesSearch && matchesTag
  })

  return (
    <div className="min-h-screen bg-[#fefccf] pb-24">
      <header className="sticky top-0 z-40 bg-[#f8f6c9] px-5 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-[#6c2f00]">
          카페 검색
        </h1>

        <div className="relative mt-4">
          <SearchIcon
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#877369]"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="카페를 검색해보세요"
            className="w-full rounded-2xl border border-[#dac2b6] bg-white py-4 pl-12 pr-4 outline-none focus:border-[#8b4513]"
          />
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {['공부하기 좋음', '와이파이', '조용함', '디저트', '24시간'].map((tag) => {
            const active = selectedTag === tag
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(active ? null : tag)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#8b4513] text-white'
                    : 'bg-[#e1e1c9] text-[#54433a] hover:bg-[#dac2b6]'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>
      </header>

      <main className="space-y-5 px-5 py-6">
        {filteredCafes.length > 0 ? (
          filteredCafes.map((cafe) => {
            const isFav = bookmarks.includes(cafe.id)
            return (
              <Link
                key={cafe.id}
                to={`/cafe/${cafe.id}`}
                className="block overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <img
                    src={cafe.image}
                    alt={cafe.name}
                    className="h-56 w-full object-cover"
                  />

                  <button
                    onClick={(e) => handleBookmark(e, cafe.id)}
                    className="absolute right-4 top-4 rounded-full bg-white p-3 shadow hover:scale-110 active:scale-90 transition-transform"
                    aria-label="즐겨찾기"
                  >
                    <Heart
                      size={20}
                      className={isFav ? 'fill-[#8b4513] text-[#8b4513]' : 'text-[#8b4513]'}
                    />
                  </button>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-[#1d1d03]">
                        {cafe.name}
                      </h2>

                      <p className="mt-1 text-[#54433a]">
                        {cafe.address}
                      </p>
                    </div>

                    <div className="rounded-full bg-[#f2f0c4] px-3 py-1 text-sm font-bold text-[#934b19]">
                      ★ {cafe.rating}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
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
            )
          })
        ) : (
          <div className="py-20 text-center text-[#877369]">
            검색 결과가 없습니다.
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}