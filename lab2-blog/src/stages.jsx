import { useState } from 'react'
import useLocalStorage from './useLocalStorage'
import App from './App'
import Header from './Header'
import { db } from './api/mock'

export function StaticBlog() {
  return (
    <main>
      <Header />
      <form>
        <h2>写文章</h2>
        <fieldset disabled>
          <label>
            标题
            <input />
          </label>
          <label>
            分类
            <select>
              <option>技术</option>
            </select>
          </label>
          <label>
            摘要
            <input />
          </label>
          <label>
            正文
            <textarea />
          </label>
          <button>发布</button>
        </fieldset>
      </form>
      <div className="layout">
        <aside>
          <h2>分类</h2>全部 · 技术 · 随笔 · 生活
        </aside>
        <section>
          {db.posts.map((p) => (
            <article key={p.id}>
              <h3>{p.title}</h3>
              <span className="badge">{p.category}</span>{' '}
              <time>{p.publishedAt}</time>
              <p>{p.summary}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
function actions(posts, setPosts) {
  return {
    posts,
    publish(post) {
      setPosts([
        {
          ...post,
          id: crypto.randomUUID(),
          publishedAt: new Date().toISOString(),
        },
        ...posts,
      ])
    },
    update(id, patch) {
      setPosts(posts.map((p) => (p.id === id ? { ...p, ...patch } : p)))
    },
    remove(id) {
      setPosts(posts.filter((p) => p.id !== id))
    },
  }
}
export function StateBlog() {
  const [posts, setPosts] = useState(db.posts)
  return <App local={actions(posts, setPosts)} />
}
export function StorageBlog() {
  const [posts, setPosts] = useLocalStorage('blog-local', db.posts)
  return <App local={actions(posts, setPosts)} />
}
