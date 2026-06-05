import { useState, useRef } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, Star } from 'lucide-react'
import { getCafeById, addReview, getLoggedInUser } from '../utils/db'

export default function WriteReview() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const cafeId = Number(searchParams.get('cafeId')) || 1
  const cafe = getCafeById(cafeId) || {
    id: cafeId,
    name: '알 수 없는 카페',
    address: '주소 정보 없음',
    rating: 0.0,
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=300&q=80',
    reviews: []
  }

  const [rating, setRating] = useState(0)
  const [content, setContent] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [imageFile, setImageFile] = useState(null)
  const fileInputRef = useRef(null)

  const tags = ['조용함', '와이파이 좋음', '좌석 편함', '커피 맛있음', '콘센트 많음']

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    )
  }

  const handleImageUploadClick = () => {
    fileInputRef.current.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImageFile(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = () => {
    if (rating === 0) {
      alert('별점을 선택해주세요.')
      return
    }
    if (!content.trim()) {
      alert('자세한 후기를 남겨주세요.')
      return
    }

    const user = getLoggedInUser()
    const newReview = {
      rating,
      content,
      tags: selectedTags,
      user: user ? user.name : '익명 사용자',
      image: imageFile || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80'
    }

    addReview(cafeId, newReview)
    alert('리뷰가 등록되었습니다.')
    navigate(`/cafe/${cafeId}`)
  }

  return (
    <div className="min-h-screen bg-[#fefccf] pb-10">
      <header className="sticky top-0 z-40 flex items-center gap-4 bg-[#f8f6c9] px-5 py-4 shadow-sm">
        <Link to={`/cafe/${cafeId}`}>
          <ArrowLeft className="text-[#6c2f00]" />
        </Link>
        <h1 className="text-2xl font-bold text-[#6c2f00]">리뷰 작성</h1>
      </header>

      <main className="space-y-8 px-5 py-8">
        <section className="flex gap-4 rounded-3xl bg-white p-5 shadow-sm">
          <img
            src={cafe.image}
            alt={cafe.name}
            className="h-24 w-24 rounded-2xl object-cover"
          />

          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold">{cafe.name}</h2>
            <p className="text-[#54433a]">{cafe.address}</p>
            <p className="mt-2 font-bold text-[#934b19]">★ {cafe.rating} 리뷰 {(cafe.reviews || []).length}개</p>
          </div>
        </section>

        <section className="text-center">
          <h3 className="text-2xl font-bold">방문은 어떠셨나요?</h3>
          <p className="mt-2 text-[#54433a]">별점을 선택해주세요</p>

          <div className="mt-6 flex justify-center gap-3">
            {[1, 2, 3, 4, 5].map((num) => (
              <button key={num} onClick={() => setRating(num)}>
                <Star
                  size={42}
                  className={
                    num <= rating
                      ? 'fill-[#934b19] text-[#934b19]'
                      : 'text-[#dac2b6]'
                  }
                />
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-2xl font-bold">자세한 후기를 남겨주세요</h3>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={500}
            placeholder="분위기, 커피 맛, 공부하기 좋은지 등을 자유롭게 작성해주세요."
            className="h-48 w-full resize-none rounded-2xl border border-[#dac2b6] bg-white p-5 outline-none focus:border-[#8b4513]"
          />
          <p className="mt-2 text-right text-sm text-[#877369]">
            {content.length} / 500
          </p>
        </section>

        <section>
          <h3 className="mb-4 text-2xl font-bold">어떤 점이 좋았나요?</h3>
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => {
              const active = selectedTags.includes(tag)

              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full border px-4 py-2 font-semibold ${
                    active
                      ? 'border-[#8b4513] bg-[#8b4513] text-white'
                      : 'border-[#dac2b6] bg-white text-[#54433a]'
                  }`}
                >
                  {tag}
                </button>
              )
            })}
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-2xl font-bold">사진 추가</h3>
          <div className="flex gap-4">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={handleImageUploadClick}
              className="flex h-28 w-28 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dac2b6] bg-white text-[#6c2f00]"
            >
              <Camera />
              <span className="mt-2 text-sm font-bold">업로드</span>
            </button>

            {imageFile && (
              <img
                src={imageFile}
                alt="리뷰 사진"
                className="h-28 w-28 rounded-2xl object-cover"
              />
            )}
          </div>
        </section>

        <button
          onClick={handleSubmit}
          className="w-full rounded-2xl bg-[#8b4513] py-5 text-xl font-bold text-white shadow-lg"
        >
          리뷰 등록하기
        </button>
      </main>
    </div>
  )
}