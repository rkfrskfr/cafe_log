import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, MapPin, Phone, Clock, Star } from 'lucide-react'
import { getCafeById, toggleBookmark, isBookmarked } from '../utils/db'

export default function CafeDetail() {
  const { id } = useParams()
  const cafe = getCafeById(id) || {
    id: Number(id),
    name: '알 수 없는 카페',
    address: '주소 없음',
    rating: 0.0,
    tags: [],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    reviews: [],
    menus: []
  }

  const [isFav, setIsFav] = useState(isBookmarked(cafe.id))

  const handleBookmarkToggle = () => {
    const nextFav = toggleBookmark(cafe.id)
    setIsFav(nextFav)
  }

  const menus = cafe.menus && cafe.menus.length > 0 ? cafe.menus : [
    { name: '시그니처 푸어오버', desc: '산미가 좋은 원두와 깔끔한 향', price: '6,500원' },
    { name: '아몬드 크루아상', desc: '고소하고 바삭한 베이커리', price: '4,700원' },
    { name: '시더 스모크 라떼', desc: '은은한 메이플 향의 라떼', price: '7,200원' },
  ]

  const reviews = cafe.reviews || []

  return (
    <div className="min-h-screen bg-[#fefccf] pb-10">
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#f8f6c9] px-5 py-3 shadow-sm">
        <Link to="/search">
          <ArrowLeft className="text-[#6c2f00]" />
        </Link>
        <h1 className="text-lg font-bold text-[#6c2f00]">카페 상세</h1>
        <Bookmark
          className={`cursor-pointer transition-transform active:scale-95 ${
            isFav ? 'fill-[#6c2f00] text-[#6c2f00]' : 'text-[#6c2f00]'
          }`}
          onClick={handleBookmarkToggle}
        />
      </header>

      <img
        src={cafe.image}
        alt={cafe.name}
        className="h-72 w-full object-cover"
      />

      <main className="space-y-5 px-5 py-5">
        <section className="rounded-3xl bg-white p-5 shadow-sm">
          <div className="mb-3 flex flex-wrap gap-2">
            {cafe.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-[#e1e1c9] px-3 py-1 text-xs">
                {tag}
              </span>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-[#1d1d03]">{cafe.name}</h2>

          <div className="mt-4 space-y-3 text-sm text-[#54433a]">
            <p className="flex gap-2">
              <MapPin size={18} /> {cafe.address}
            </p>
            <p className="flex gap-2">
              <Phone size={18} /> {cafe.phone || '051-123-4567'}
            </p>
            <p className="flex gap-2">
              <Clock size={18} /> {cafe.hours || '매일 08:00 - 21:00'}
            </p>
          </div>

          <div className="mt-5 rounded-2xl bg-[#f2f0c4] py-4 text-center">
            <p className="font-bold text-[#934b19]">
              <Star size={18} className="inline mr-1 fill-[#934b19] text-[#934b19]" /> {cafe.rating}
            </p>
            <p className="text-xs text-[#54433a]">{reviews.length}개 리뷰</p>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-[#6c2f00]">대표 메뉴</h3>
          <div className="space-y-4">
            {menus.map((menu, index) => (
              <div key={index} className="flex justify-between gap-4 border-b border-[#fefccf] pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="font-bold">{menu.name}</p>
                  <p className="text-sm text-[#54433a]">{menu.desc || menu.description}</p>
                </div>
                <p className="font-bold text-[#934b19]">{menu.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-sm">
          <h3 className="mb-2 text-xl font-bold text-[#6c2f00]">위치</h3>
          <div className="flex h-40 flex-col items-center justify-center rounded-2xl bg-[#e1e1c9] p-4 text-[#54433a] text-center">
            <p className="font-bold">{cafe.name}</p>
            <p className="text-sm mt-1">{cafe.address}</p>
          </div>
          <button
            onClick={() => {
              window.open(
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  cafe.name + ' ' + cafe.address
                )}`,
                '_blank'
              )
            }}
            className="mt-3 w-full rounded-full border border-[#8b4513] py-3 font-bold text-[#6c2f00] hover:bg-[#8b4513] hover:text-white transition-colors"
          >
            구글 지도에서 보기
          </button>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-xl font-bold text-[#6c2f00]">방문하기</h3>
          <p className="text-sm text-[#54433a]">
            이 카페가 마음에 들었다면 리뷰를 남기거나 즐겨찾기에 추가해보세요.
          </p>

          <Link
            to={`/review?cafeId=${cafe.id}`}
            className="mt-5 block rounded-2xl bg-[#8b4513] py-4 text-center font-bold text-white shadow hover:bg-[#6c2f00] transition-colors"
          >
            리뷰 작성하기
          </Link>

          <button
            onClick={handleBookmarkToggle}
            className="mt-3 w-full rounded-2xl border border-[#8b4513] py-4 font-bold text-[#6c2f00] hover:bg-[#8b4513] hover:text-white transition-colors"
          >
            {isFav ? '즐겨찾기 해제' : '즐겨찾기 추가'}
          </button>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-[#6c2f00]">커뮤니티 리뷰</h3>
          <div className="space-y-4">
            {reviews.length > 0 ? (
              reviews.map((review, index) => (
                <div key={index} className="border-b border-[#e1e1c9] pb-3 last:border-0">
                  <p className="text-[#934b19]">
                    {'★'.repeat(Math.round(review.rating)) + '☆'.repeat(5 - Math.round(review.rating))}
                  </p>
                  <p className="mt-1 text-sm text-[#1d1d03]">{review.content}</p>
                  <p className="mt-2 text-xs text-[#54433a]">
                    {review.user || '익명 사용자'} · {review.date}
                  </p>
                  {review.tags && review.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {review.tags.map((t) => (
                        <span key={t} className="rounded-full bg-[#f2f0c4] px-2 py-0.5 text-[10px] text-[#54433a]">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="py-4 text-center text-[#877369] text-sm">등록된 리뷰가 없습니다. 첫 리뷰를 작성해보세요!</p>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}