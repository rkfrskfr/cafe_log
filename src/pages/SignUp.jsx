import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Coffee, Lock, Mail, User as UserIcon, Heart, Star, LogOut, FileText, ChevronRight, Settings } from 'lucide-react'
import { getLoggedInUser, signupUser, loginUser, logout, getCafes } from '../utils/db'

export default function SignUp() {
  const navigate = useNavigate()
  const loggedInUser = getLoggedInUser()

  const [isLoginMode, setIsLoginMode] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user', // 'user' or 'owner'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleLogout = () => {
    logout()
    alert('로그아웃 되었습니다.')
    navigate('/')
  }

  const handleSubmit = () => {
    if (isLoginMode) {
      if (!form.email || !form.password) {
        alert('이메일과 비밀번호를 입력해주세요.')
        return
      }
      const res = loginUser(form.email, form.password)
      if (res.success) {
        alert(`${res.user.name}님, 환영합니다!`)
        navigate('/')
      } else {
        alert(res.message)
      }
    } else {
      if (!form.name || !form.email || !form.password) {
        alert('이름, 이메일, 비밀번호를 모두 입력해주세요.')
        return
      }
      const res = signupUser(form)
      if (res.success) {
        alert('회원가입이 완료되었습니다!')
        navigate('/')
      } else {
        alert(res.message)
      }
    }
  }

  // --- MY PAGE VIEWS FOR LOGGED IN USERS ---
  if (loggedInUser) {
    const allCafes = getCafes()
    const bookmarks = loggedInUser.bookmarks || []
    const myBookmarkedCafes = allCafes.filter((c) => bookmarks.includes(c.id))

    // Collect reviews written by this user
    const myReviews = []
    allCafes.forEach((c) => {
      if (c.reviews) {
        c.reviews.forEach((r) => {
          if (r.user === loggedInUser.name) {
            myReviews.push({
              cafeId: c.id,
              cafeName: c.name,
              ...r
            })
          }
        })
      }
    })

    // Collect cafes registered by this owner
    const myCafes = allCafes.filter((c) => c.ownerEmail === loggedInUser.email)

    return (
      <div className="min-h-screen bg-[#fefccf] pb-24">
        <header className="sticky top-0 z-40 flex items-center justify-between bg-[#f8f6c9] px-5 py-4 shadow-sm">
          <Link to="/">
            <ArrowLeft className="text-[#6c2f00]" />
          </Link>
          <h1 className="text-xl font-bold text-[#6c2f00]">마이페이지</h1>
          <div className="w-6" />
        </header>

        <main className="px-5 py-6 space-y-6">
          {/* Profile Card */}
          <section className="rounded-3xl bg-white p-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e1e1c9] text-3xl">
                👤
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-[#1d1d03]">{loggedInUser.name}</h2>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    loggedInUser.role === 'owner' ? 'bg-[#ffdad6] text-[#ba1a1a]' : 'bg-[#e8f5e9] text-[#2e7d32]'
                  }`}>
                    {loggedInUser.role === 'owner' ? '카페 사장님' : '일반 회원'}
                  </span>
                </div>
                <p className="text-sm text-[#877369] mt-0.5">{loggedInUser.email}</p>
              </div>
            </div>
          </section>

          {/* Owner Dashboard */}
          {loggedInUser.role === 'owner' && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#6c2f00]">내 등록 카페 관리</h3>
                <Link to="/register-cafe" className="text-xs font-bold text-[#934b19] underline">
                  + 새 카페 등록
                </Link>
              </div>

              <div className="space-y-3">
                {myCafes.length > 0 ? (
                  myCafes.map((cafe) => (
                    <div key={cafe.id} className="rounded-2xl bg-white p-4 shadow-sm flex gap-4">
                      <img src={cafe.image} alt={cafe.name} className="h-16 w-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#1d1d03] truncate">{cafe.name}</h4>
                        <p className="text-xs text-[#54433a] truncate">{cafe.address}</p>
                        <div className="mt-2 flex gap-2">
                          <Link
                            to={`/menu?cafeId=${cafe.id}`}
                            className="rounded-lg bg-[#8b4513] px-3 py-1 text-xs font-bold text-white shadow hover:bg-[#6c2f00]"
                          >
                            메뉴 관리
                          </Link>
                          <Link
                            to={`/cafe/${cafe.id}`}
                            className="rounded-lg border border-[#8b4513] px-3 py-1 text-xs font-bold text-[#6c2f00] hover:bg-[#8b4513] hover:text-white"
                          >
                            상세 보기
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl bg-white/50 border border-dashed border-[#dac2b6] p-8 text-center text-[#877369] text-sm">
                    등록된 카페가 없습니다.<br />
                    상단의 '+ 새 카페 등록'을 통해 카페를 소개해 보세요!
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Regular User Dashboard */}
          {loggedInUser.role === 'user' && (
            <>
              {/* Bookmarks Section */}
              <section className="space-y-3">
                <h3 className="text-lg font-bold text-[#6c2f00] flex items-center gap-1">
                  <Heart size={18} className="fill-[#8b4513] text-[#8b4513]" />
                  즐겨찾는 카페
                </h3>
                <div className="space-y-3">
                  {myBookmarkedCafes.length > 0 ? (
                    myBookmarkedCafes.map((cafe) => (
                      <Link
                        key={cafe.id}
                        to={`/cafe/${cafe.id}`}
                        className="rounded-2xl bg-white p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={cafe.image} alt={cafe.name} className="h-12 w-12 rounded-xl object-cover shrink-0" />
                          <div className="min-w-0">
                            <h4 className="font-bold text-[#1d1d03] truncate">{cafe.name}</h4>
                            <p className="text-xs text-[#54433a] truncate">{cafe.address}</p>
                          </div>
                        </div>
                        <div className="flex items-center text-[#934b19] font-bold text-sm">
                          ★ {cafe.rating}
                          <ChevronRight size={18} className="text-[#877369] ml-1" />
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="rounded-2xl bg-white/50 border border-dashed border-[#dac2b6] p-8 text-center text-[#877369] text-sm">
                      즐겨찾기에 등록된 카페가 없습니다.<br />
                      마음에 드는 카페의 하트 아이콘을 눌러보세요!
                    </div>
                  )}
                </div>
              </section>

              {/* Written Reviews Section */}
              <section className="space-y-3">
                <h3 className="text-lg font-bold text-[#6c2f00] flex items-center gap-1">
                  <FileText size={18} className="text-[#8b4513]" />
                  내가 작성한 리뷰
                </h3>
                <div className="space-y-3">
                  {myReviews.length > 0 ? (
                    myReviews.map((rev, idx) => (
                      <Link
                        key={idx}
                        to={`/cafe/${rev.cafeId}`}
                        className="block rounded-2xl bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-bold text-[#1d1d03] text-sm">{rev.cafeName}</h4>
                          <span className="text-xs text-[#877369]">{rev.date}</span>
                        </div>
                        <p className="text-xs text-[#934b19] font-bold">
                          {'★'.repeat(Math.round(rev.rating))}
                        </p>
                        <p className="text-xs text-[#54433a] mt-1 line-clamp-2">{rev.content}</p>
                      </Link>
                    ))
                  ) : (
                    <div className="rounded-2xl bg-white/50 border border-dashed border-[#dac2b6] p-8 text-center text-[#877369] text-sm">
                      작성된 리뷰가 없습니다.
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          {/* Logout Section */}
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#ba1a1a] py-4 text-lg font-bold text-[#ba1a1a] hover:bg-[#ffdad6] transition-colors"
          >
            <LogOut size={20} />
            로그아웃
          </button>
        </main>
      </div>
    )
  }

  // --- SIGN UP / LOG IN FORM VIEW ---
  return (
    <div className="min-h-screen bg-[#fefccf] pb-10">
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#f8f6c9] px-5 py-4 shadow-sm">
        <Link to="/">
          <ArrowLeft className="text-[#6c2f00]" />
        </Link>

        <div className="flex items-center gap-2">
          <Coffee className="text-[#6c2f00]" />
          <h1 className="text-xl font-bold text-[#6c2f00]">CafeLog</h1>
        </div>

        <div className="w-6" />
      </header>

      <main className="flex min-h-[calc(100vh-80px)] items-center px-5 py-8">
        <section className="w-full rounded-3xl bg-white p-6 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#e1e1c9] text-4xl">
              ☕
            </div>

            <h2 className="text-3xl font-bold text-[#1d1d03]">
              {isLoginMode ? '로그인' : '회원가입'}
            </h2>

            <p className="mt-3 text-[#54433a] text-sm leading-relaxed">
              {isLoginMode
                ? 'CafeLog에 로그인하고 맛있는 공부 공간을 탐색해 보세요!'
                : 'CafeLog에서 나에게 맞는 카페를 찾아보세요.'}
            </p>
          </div>

          <div className="space-y-4">
            {!isLoginMode && (
              <IconInput
                icon={<UserIcon size={22} />}
                label="이름"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="이름을 입력하세요"
              />
            )}

            <IconInput
              icon={<Mail size={22} />}
              label="이메일"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />

            <IconInput
              icon={<Lock size={22} />}
              label="비밀번호"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="비밀번호를 입력하세요"
            />

            {!isLoginMode && (
              <div>
                <label className="mb-2 block text-sm font-bold tracking-widest text-[#54433a]">
                  가입 유형
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, role: 'user' }))}
                    className={`rounded-2xl border py-4 font-bold transition-all ${
                      form.role === 'user'
                        ? 'border-[#8b4513] bg-[#8b4513] text-white shadow'
                        : 'border-[#dac2b6] bg-[#fefccf] text-[#54433a]'
                    }`}
                  >
                    일반 사용자
                  </button>

                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, role: 'owner' }))}
                    className={`rounded-2xl border py-4 font-bold transition-all ${
                      form.role === 'owner'
                        ? 'border-[#8b4513] bg-[#8b4513] text-white shadow'
                        : 'border-[#dac2b6] bg-[#fefccf] text-[#54433a]'
                    }`}
                  >
                    카페 사장님
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleSubmit}
              className="mt-6 w-full rounded-2xl bg-[#8b4513] py-5 text-lg font-bold text-white shadow-lg hover:bg-[#6c2f00] transition-colors"
            >
              {isLoginMode ? '로그인하기' : '가입하기'}
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#54433a]">
              {isLoginMode ? '아직 계정이 없으신가요?' : '이미 계정이 있으신가요?'}
              <button
                onClick={() => setIsLoginMode(!isLoginMode)}
                className="ml-2 font-bold text-[#6c2f00] underline"
              >
                {isLoginMode ? '회원가입' : '로그인'}
              </button>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

function IconInput({
  icon,
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold tracking-widest text-[#54433a]">
        {label}
      </label>

      <div className="flex items-center gap-3 rounded-xl border border-[#dac2b6] bg-[#fefccf] px-4">
        <div className="text-[#877369]">{icon}</div>

        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent py-4 outline-none"
        />
      </div>
    </div>
  )
}