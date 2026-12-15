import { useState } from 'react'
import useLocalStorage from './useLocalStorage'
import { db } from './api/mock'
import Header from './Header'
import PostForm from './PostForm'
import CategoryFilter from './CategoryFilter'
import PostList from './PostList'
import PostDetail from './PostDetail'

export default function App() {
  const [posts, setPosts] = useLocalStorage('blog-local', db.posts)
  const [category, setCategory] = useState('全部')
  const [viewId, setViewId] = useState(null)
  const [editId, setEditId] = useState(null)
  function publish(post) {
    setPosts([
      {
        ...post,
        id: crypto.randomUUID(),
        publishedAt: new Date().toISOString(),
      },
      ...posts,
    ])
  }
  function update(id, patch) {
    setPosts(posts.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }
  function remove(id) {
    setPosts(posts.filter((p) => p.id !== id))
  }
  const filtered =
    category === '全部' ? posts : posts.filter((p) => p.category === category)
  const editing = posts.find((p) => p.id === editId)
  function save(draft) {
    if (editing) update(editId, draft)
    else publish(draft)
    setEditId(null)
    setCategory('全部')
  }
  function changeCategory(c) {
    setCategory(c)
    setViewId(null)
  }
  return (
    <main>
      <Header />

      <PostForm
        key={editId || 'new'}
        post={editing}
        onSave={save}
        onCancel={() => setEditId(null)}
      />
      <div className="layout">
        <CategoryFilter
          category={category}
          posts={posts}
          onChange={changeCategory}
        />
        <section>
          {viewId ? (
            <PostDetail
              post={posts.find((p) => p.id === viewId)}
              onClose={() => setViewId(null)}
            />
          ) : (
            <PostList
              posts={filtered}
              onOpen={setViewId}
              onEdit={setEditId}
              onRemove={(id) => {
                remove(id)
                if (editId === id) setEditId(null)
              }}
            />
          )}
        </section>
      </div>
    </main>
  )
}
