import api from './axios'

const STORAGE_KEY = 'articlix-overrides'

let allArticles = null

function readOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (e) {
    return {}
  }
}

function writeOverrides(map) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)) } catch (e) {}
}

function generateDate() {
  return new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString()
}

async function generateArticles() {
  if (allArticles) return allArticles
  const response = await api.get('/posts')
  const overrides = readOverrides()
  allArticles = response.data.map((post) => {
    const base = {
      ...post,
      date: generateDate(),
      status: post.id % 3 === 0 ? 'retiré' : 'publié',
    }
    return overrides[post.id] ? { ...base, ...overrides[post.id] } : base
  })
  return allArticles
}

/**
 * Retourne les articles filtrés et paginés.
 * @param {{status?: string, search?: string, limit?: number, page?: number}} params
 * @returns {Promise<{data: Array, validPosts: Array, totalPost: number, totalPages: number}>}
 */
export async function getAllArticles({ status, search, limit = 10, page = 1 } = {}) {
  let posts = await generateArticles()

  if (status) posts = posts.filter((post) => post.status === status)
  if (search) {
    const q = search.toLowerCase()
    posts = posts.filter((post) => post.title.toLowerCase().includes(q))
  }

  const totalPost = posts.length
  const totalPages = Math.max(1, Math.ceil(totalPost / limit))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const validPosts = posts.slice((safePage - 1) * limit, safePage * limit)

  return { data: posts, validPosts, totalPost, totalPages }
}

export async function getArticleByID(id) {
  const posts = await generateArticles()
  return posts.find((post) => post.id === id)
}

export async function updateArticle(id, payload) {
  const posts = await generateArticles()
  const idx = posts.findIndex((a) => a.id === id)
  if (idx === -1) return null

  const updated = { ...posts[idx], ...payload, id }
  posts[idx] = updated
  allArticles = posts

  const overrides = readOverrides()
  overrides[id] = {
    status: updated.status,
    date: updated.date,
    body: updated.body,
    title: updated.title,
  }
  writeOverrides(overrides)

  return updated
}