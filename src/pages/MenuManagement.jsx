import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Coffee, Plus, Trash2 } from 'lucide-react'
import { getCafes, getLoggedInUser, addMenu, deleteMenu } from '../utils/db'

export default function MenuManagement() {
  const [searchParams] = useSearchParams()
  const cafeIdParam = searchParams.get('cafeId')

  const owner = getLoggedInUser()
  const allCafes = getCafes()
  const ownerCafes = allCafes.filter((c) => c.ownerEmail === (owner ? owner.email : null))

  // Determine which cafe to manage
  const initialCafeId = cafeIdParam
    ? Number(cafeIdParam)
    : (ownerCafes[0]?.id || 1)

  const [selectedCafeId, setSelectedCafeId] = useState(initialCafeId)
  const [renderKey, setRenderKey] = useState(0) // State to force re-render on data modification

  const currentCafe = getCafes().find((c) => c.id === selectedCafeId) || getCafes()[0] || {
    id: selectedCafeId,
    name: '알 수 없는 카페',
    menus: []
  }

  const menus = currentCafe.menus || []

  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAddMenu = () => {
    if (!form.name || !form.price) {
      alert('메뉴 이름과 가격을 입력해주세요.')
      return
    }

    addMenu(selectedCafeId, {
      name: form.name,
      category: form.category,
      price: form.price,
      description: form.description,
    })

    setForm({
      name: '',
      category: '',
      price: '',
      description: '',
    })

    alert('메뉴가 추가되었습니다.')
    setRenderKey((k) => k + 1)
  }

  const handleDeleteMenu = (id) => {
    if (confirm('이 메뉴를 삭제하시겠습니까?')) {
      deleteMenu(selectedCafeId, id)
      setRenderKey((k) => k + 1)
    }
  }

  return (
    <div className="min-h-screen bg-[#fefccf] pb-10">
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#f8f6c9] px-5 py-4 shadow-sm">
        <Link to="/signup">
          <ArrowLeft className="text-[#6c2f00]" />
        </Link>
        <h1 className="text-xl font-bold text-[#6c2f00]">메뉴 관리</h1>
        <Coffee className="text-[#6c2f00]" />
      </header>

      <main className="space-y-8 px-5 py-8">
        <section>
          <h2 className="text-3xl font-bold text-[#6c2f00]">Menu Management</h2>
          <p className="mt-2 text-[#54433a] text-sm">
            <strong className="text-[#8b4513]">{currentCafe.name}</strong>의 대표 메뉴와 가격 정보를 등록하고 관리하세요.
          </p>
        </section>

        {/* Cafe Selector Dropdown for Owners with multiple cafes */}
        {ownerCafes.length > 1 && (
          <section className="rounded-3xl bg-white p-5 shadow-sm">
            <label className="block text-sm font-bold text-[#54433a] mb-2">관리할 카페 선택</label>
            <select
              value={selectedCafeId}
              onChange={(e) => {
                setSelectedCafeId(Number(e.target.value))
                setRenderKey((k) => k + 1)
              }}
              className="w-full rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4 py-3 outline-none focus:border-[#8b4513] text-sm font-semibold text-[#6c2f00]"
            >
              {ownerCafes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </section>
        )}

        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="mb-5 text-2xl font-bold text-[#1d1d03]">
            새 메뉴 등록
          </h3>

          <div className="space-y-4">
            <Input
              label="메뉴 이름"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="예: 바닐라 크림 라떼"
            />

            <Input
              label="카테고리"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="예: 커피 / 디저트 / 음료"
            />

            <Input
              label="가격"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="예: 5,500원"
            />

            <div>
              <label className="mb-2 block text-sm font-bold tracking-widest text-[#54433a]">
                메뉴 설명
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="메뉴의 특징을 간단히 작성해주세요."
                className="h-28 w-full resize-none rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4 py-4 outline-none focus:border-[#8b4513]"
              />
            </div>

            <button
              onClick={handleAddMenu}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#8b4513] py-4 text-lg font-bold text-white shadow hover:bg-[#6c2f00] transition-colors"
            >
              <Plus size={22} />
              메뉴 추가하기
            </button>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-[#1d1d03]">
              등록된 메뉴
            </h3>
            <span className="rounded-full bg-[#e1e1c9] px-3 py-1 text-sm font-bold text-[#54433a]">
              총 {menus.length}개
            </span>
          </div>

          <div className="space-y-4">
            {menus.length > 0 ? (
              menus.map((menu) => (
                <div
                  key={menu.id}
                  className="flex gap-4 rounded-3xl bg-white p-4 shadow-sm"
                >
                  <img
                    src={menu.image}
                    alt={menu.name}
                    className="h-24 w-24 rounded-2xl object-cover shrink-0"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <div>
                        <h4 className="text-lg font-bold text-[#1d1d03] truncate">
                          {menu.name}
                        </h4>
                        <p className="text-sm text-[#877369]">
                          {menu.category || '카테고리 없음'}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteMenu(menu.id)}
                        className="h-fit rounded-full bg-[#ffdad6] p-2 text-[#ba1a1a] hover:bg-[#ffcdc9] transition-colors shrink-0"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <p className="mt-2 font-bold text-[#934b19]">
                      {menu.price}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm text-[#54433a]">
                      {menu.desc || menu.description || '메뉴 설명이 없습니다.'}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl bg-white/50 border border-dashed border-[#dac2b6] p-8 text-center text-[#877369] text-sm">
                등록된 메뉴가 없습니다. 새 메뉴를 추가해 보세요!
              </div>
            )}
          </div>
        </section>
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
        className="w-full rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4 py-4 outline-none focus:border-[#8b4513]"
      />
    </div>
  )
}