import { cafes as initialCafes } from '../data/cafes'

// Initialize data if not present
const INIT_CAFES = initialCafes.map((cafe) => {
  // Add initial reviews and menu items if they don't exist
  return {
    ...cafe,
    reviews: [
      {
        rating: 5,
        content: '조용해서 과제하기 좋고 콘센트도 많아요.',
        date: '2026-06-05',
        user: '김철수',
        tags: ['조용함', '와이파이 좋음', '콘센트 많음']
      },
      {
        rating: 4.5,
        content: '커피 맛이 좋고 분위기가 따뜻해서 자주 가고 싶어요.',
        date: '2026-06-04',
        user: '이영희',
        tags: ['커피 맛있음', '좌석 편함']
      }
    ],
    menus: [
      {
        id: 1,
        name: '시그니처 푸어오버',
        category: '커피',
        price: '6,500원',
        description: '산미가 좋은 원두와 깔끔한 향',
        image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 2,
        name: '아몬드 크루아상',
        category: '디저트',
        price: '4,700원',
        description: '고소하고 바삭한 베이커리',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 3,
        name: '시더 스모크 라떼',
        category: '커피',
        price: '7,200원',
        description: '은은한 메이플 향의 라떼',
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80',
      }
    ]
  }
})

// Cafes CRUD
export function getCafes() {
  const data = localStorage.getItem('cafelog_cafes')
  if (!data) {
    localStorage.setItem('cafelog_cafes', JSON.stringify(INIT_CAFES))
    return INIT_CAFES
  }
  return JSON.parse(data)
}

export function saveCafes(cafes) {
  localStorage.setItem('cafelog_cafes', JSON.stringify(cafes))
}

export function getCafeById(id) {
  const cafes = getCafes()
  return cafes.find((cafe) => cafe.id === Number(id))
}

export function addCafe(cafe) {
  const cafes = getCafes()
  const newCafe = {
    id: Date.now(),
    rating: 0.0,
    reviews: [],
    menus: [],
    tags: cafe.category ? [getCategoryLabel(cafe.category)] : [],
    ...cafe,
  }
  cafes.push(newCafe)
  saveCafes(cafes)
  return newCafe
}

function getCategoryLabel(cat) {
  switch (cat) {
    case 'study': return '공부하기 좋음'
    case 'dessert': return '디저트'
    case 'quiet': return '조용함'
    case 'late': return '24시간'
    default: return ''
  }
}

// Reviews & Ratings
export function addReview(cafeId, review) {
  const cafes = getCafes()
  const cafeIndex = cafes.findIndex((c) => c.id === Number(cafeId))
  if (cafeIndex === -1) return null

  const newReview = {
    id: Date.now(),
    date: new Date().toISOString().split('T')[0],
    ...review,
  }

  cafes[cafeIndex].reviews = cafes[cafeIndex].reviews || []
  cafes[cafeIndex].reviews.unshift(newReview)

  // Recalculate average rating
  const total = cafes[cafeIndex].reviews.reduce((sum, r) => sum + Number(r.rating), 0)
  const avg = total / cafes[cafeIndex].reviews.length
  cafes[cafeIndex].rating = parseFloat(avg.toFixed(1))

  saveCafes(cafes)
  return cafes[cafeIndex]
}

// Menus CRUD
export function addMenu(cafeId, menu) {
  const cafes = getCafes()
  const cafeIndex = cafes.findIndex((c) => c.id === Number(cafeId))
  if (cafeIndex === -1) return null

  const newMenu = {
    id: Date.now(),
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80',
    ...menu,
  }

  cafes[cafeIndex].menus = cafes[cafeIndex].menus || []
  cafes[cafeIndex].menus.unshift(newMenu)
  saveCafes(cafes)
  return cafes[cafeIndex]
}

export function deleteMenu(cafeId, menuId) {
  const cafes = getCafes()
  const cafeIndex = cafes.findIndex((c) => c.id === Number(cafeId))
  if (cafeIndex === -1) return null

  cafes[cafeIndex].menus = cafes[cafeIndex].menus || []
  cafes[cafeIndex].menus = cafes[cafeIndex].menus.filter((m) => m.id !== Number(menuId))
  saveCafes(cafes)
  return cafes[cafeIndex]
}

// User & Auth Management
export function getUsers() {
  const data = localStorage.getItem('cafelog_users')
  return data ? JSON.parse(data) : []
}

export function saveUsers(users) {
  localStorage.setItem('cafelog_users', JSON.stringify(users))
}

export function getLoggedInUser() {
  const data = localStorage.getItem('cafelog_logged_in_user')
  return data ? JSON.parse(data) : null
}

export function setLoggedInUser(user) {
  if (user) {
    localStorage.setItem('cafelog_logged_in_user', JSON.stringify(user))
    // Sync back to users database
    const users = getUsers()
    const index = users.findIndex((u) => u.email === user.email)
    if (index !== -1) {
      users[index] = user
      saveUsers(users)
    }
  } else {
    localStorage.removeItem('cafelog_logged_in_user')
  }
}

export function signupUser(userForm) {
  const users = getUsers()
  if (users.some((u) => u.email === userForm.email)) {
    return { success: false, message: '이미 가입된 이메일입니다.' }
  }

  const newUser = {
    bookmarks: [],
    ...userForm,
  }
  users.push(newUser)
  saveUsers(users)
  setLoggedInUser(newUser)
  return { success: true, user: newUser }
}

export function loginUser(email, password) {
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)
  if (!user) {
    return { success: false, message: '이메일 또는 비밀번호가 일치하지 않습니다.' }
  }
  setLoggedInUser(user)
  return { success: true, user }
}

export function logout() {
  setLoggedInUser(null)
}

// Bookmark operations
export function getBookmarks() {
  const user = getLoggedInUser()
  if (user) {
    return user.bookmarks || []
  }
  const guestData = localStorage.getItem('cafelog_guest_bookmarks')
  return guestData ? JSON.parse(guestData) : []
}

export function toggleBookmark(cafeId) {
  const idNum = Number(cafeId)
  const user = getLoggedInUser()
  if (user) {
    user.bookmarks = user.bookmarks || []
    if (user.bookmarks.includes(idNum)) {
      user.bookmarks = user.bookmarks.filter((id) => id !== idNum)
    } else {
      user.bookmarks.push(idNum)
    }
    setLoggedInUser(user) // This saves and updates the user in list as well
    return user.bookmarks.includes(idNum)
  } else {
    let guestBookmarks = getBookmarks()
    if (guestBookmarks.includes(idNum)) {
      guestBookmarks = guestBookmarks.filter((id) => id !== idNum)
    } else {
      guestBookmarks.push(idNum)
    }
    localStorage.setItem('cafelog_guest_bookmarks', JSON.stringify(guestBookmarks))
    return guestBookmarks.includes(idNum)
  }
}

export function isBookmarked(cafeId) {
  return getBookmarks().includes(Number(cafeId))
}
