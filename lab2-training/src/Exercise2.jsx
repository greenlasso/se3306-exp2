const post = { id: 1, title: '第一篇', category: '技术' }
const posts = [post, { id: 2, title: '第二篇', category: '随笔' }]
const newPost = { id: 3, title: '第三篇', category: '生活' }

const add = (a, b) => a + b
const { title, category } = post
const nextPosts = [newPost, ...posts]
const titles = posts.map((p) => p.title)
const tech = posts.filter((p) => p.category === '技术')
const second = posts.find((p) => p.id === 2)
const message = `文章：${title}，分类：${category}`

const results = {
  sum: add(1, 2),
  title,
  category,
  nextPosts,
  titles,
  tech,
  second,
  message,
}
console.log(results)
export default function ES6() {
  return (
    <>
      <h1>ES6 语法练习</h1>
      <pre>{JSON.stringify(results, null, 2)}</pre>
    </>
  )
}
