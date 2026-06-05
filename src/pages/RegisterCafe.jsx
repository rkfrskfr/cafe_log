import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, Clock, Info, MapPin } from 'lucide-react'
import { addCafe, getLoggedInUser } from '../utils/db'

export default function RegisterCafe() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [form, setForm] = useState({
    name: '',
    category: '',
    hours: '',
    address: '',
    description: '',
  })
  const [imageFile, setImageFile] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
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
    if (!form.name || !form.address || !form.category) {
      alert('카페 이름, 카테고리, 주소는 필수 입력 정보입니다.')
      return
    }

    const owner = getLoggedInUser()
    const newCafe = {
      name: form.name,
      category: form.category,
      hours: form.hours || '매일 09:00 - 21:00',
      address: form.address,
      description: form.description,
      image: imageFile || 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
      ownerEmail: owner && owner.role === 'owner' ? owner.email : null
    }

    addCafe(newCafe)
    alert('카페 등록 신청이 완료되었습니다.')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#fefccf] pb-10">
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#f8f6c9] px-5 py-4 shadow-sm">
        <Link to="/">
          <ArrowLeft className="text-[#6c2f00]" />
        </Link>
        <h1 className="text-xl font-bold text-[#6c2f00]">카페 등록</h1>
        <div className="w-6" />
      </header>

      <main className="px-5 py-8">
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-[#1d1d03]">환영합니다, 파트너님</h2>
          <p className="mt-3 text-lg leading-relaxed text-[#54433a]">
            CafeLog 학생 커뮤니티에 소개할 카페 정보를 등록해주세요.
          </p>
        </section>

        <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm">
          <div>
            <p className="mb-3 text-sm font-bold tracking-widest text-[#54433a]">
              대표 카페 사진
            </p>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            <button
              onClick={handleImageUploadClick}
              className="relative flex h-48 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#dac2b6] bg-[#fefccf] text-[#6c2f00] hover:bg-[#f6f4b6] transition-colors"
            >
              {imageFile ? (
                <img
                  src={imageFile}
                  alt="업로드 이미지"
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <Camera size={42} />
                  <span className="mt-4 text-lg font-semibold">
                    카페 대표 사진 업로드
                  </span>
                  <span className="mt-1 text-sm text-[#877369]">
                    JPG 또는 PNG 파일
                  </span>
                </>
              )}
            </button>
          </div>

          <Input
            label="카페 이름"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="예: 라이브러리 코너"
          />

          <div>
            <label className="mb-2 block text-sm font-bold tracking-widest text-[#54433a]">
              카테고리
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4 py-4 text-lg outline-none focus:border-[#8b4513]"
            >
              <option value="">카테고리 선택</option>
              <option value="study">공부하기 좋은 카페</option>
              <option value="dessert">디저트 카페</option>
              <option value="quiet">조용한 카페</option>
              <option value="late">늦게까지 여는 카페</option>
            </select>
          </div>

          <IconInput
            label="영업 시간"
            icon={<Clock size={22} />}
            name="hours"
            value={form.hours}
            onChange={handleChange}
            placeholder="예: 09:00 - 21:00"
          />

          <IconInput
            label="주소"
            icon={<MapPin size={22} />}
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="예: 부산광역시 사상구 대학로 47"
          />

          <div>
            <label className="mb-2 block text-sm font-bold tracking-widest text-[#54433a]">
              카페 설명
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="카페 분위기, 와이파이, 대표 메뉴 등을 입력해주세요."
              className="h-36 w-full resize-none rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4 py-4 text-lg outline-none focus:border-[#8b4513]"
            />
          </div>

          <div className="flex gap-3 rounded-2xl bg-[#f2f0c4] p-4 text-[#54433a]">
            <Info size={22} className="mt-1 shrink-0" />
            <p className="text-sm leading-relaxed">
              등록된 카페 정보는 즉시 CafeLog에 표시됩니다.
              학생들이 공부하기 좋은 공간을 찾을 수 있도록 정확히 작성해주세요.
            </p>
          </div>
        </section>

        <button
          onClick={handleSubmit}
          className="mt-8 w-full rounded-full bg-[#8b4513] py-5 text-xl font-bold text-white shadow-lg hover:bg-[#6c2f00] transition-colors"
        >
          카페 등록 신청하기
        </button>
      </main>
    </div>
  )
}

function Input({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold tracking-widest text-[#54433a]">
        {label}
      </label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4 py-4 text-lg outline-none focus:border-[#8b4513]"
      />
    </div>
  )
}

function IconInput({ label, icon, name, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold tracking-widest text-[#54433a]">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4">
        <div className="text-[#54433a]">{icon}</div>
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent py-4 text-lg outline-none"
        />
      </div>
    </div>
  )
}