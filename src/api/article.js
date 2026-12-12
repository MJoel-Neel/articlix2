import { article } from 'framer-motion/client'
import api from './axios'

let allArticles = null
async function generateArticles() {
    if (allArticles) return allArticles

    allArticles = await api.get('/posts')
    allArticles = allArticles.data.map(post => {
        let status = post.id % 3 === 0 ? 'retiré' : 'publié'
        return { ...post, date: generateDate(), status: status }
    })

    return allArticles
}

export async function getAllArticles({ status, search, limit, page }) {
    let posts = await generateArticles()

    if (posts) {
        if (status) {
            posts = posts.filter(post => post.status === status)
        }
        if (search) {
            posts = posts.filter(post => post.title.includes(search))
        }

        const totalPost = posts.length
        const validPosts = articlePagination({
            limit: limit,
            posts: posts,
            page: page,
            totalPost: totalPost
        })

        return {
            data: posts,
            validPosts: validPosts,
            totalPost: totalPost
        }
    }

    return {
        data: {},
        totalPost: 0
    }
}

export function generateDate() {
    return new Date(
        Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000
    ).toISOString()
}

export async function getArticleByID(id = 8) {
    const posts = await generateArticles()
    const singlePost = posts.find(post => (post.id === id))
    return singlePost
}

export async function updateArticle(id, payload) {
    await api.get(`/posts/${id}`)
    if(!allArticles) return {}
    const idx = allArticles.findIndex((article) => article.id === id)
    if(idx === -1) return
    
    allArticles[idx] = {
        ...allArticles[idx],
        id: id,
        status: payload.status,
        date: payload.date,
        body: payload.body,
        title: payload.title,
    }
    return allArticles[idx]
}

function articlePagination({
    limit,
    posts,
    page,
    totalPost
}) {
    const numberOfPage = Math.ceil(posts.length / limit)
    page = page > numberOfPage ? numberOfPage : page

    const start = limit * (page - 1)
    const end = start + limit

    const parginedposts = posts.slice(start, end)
    return parginedposts
}