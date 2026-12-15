import { useState } from 'react'
import { usePostStore } from './usePostStore'
import Header from './Header'
import PostForm from './PostForm'
import CategoryFilter from './CategoryFilter'
import PostList from './PostList'
import PostDetail from './PostDetail'
import RemotePosts from './RemotePosts'

export default function App({ local }) {
  const [remote, setRemote] = useState(false)
  const [category, setCategory] = useState('全部')
  const [viewId, setViewId] = useState(null)
  const [editId, setEditId] = useState(null)
  const savedPosts = usePostStore((s) => s.posts)
  const posts = local ? local.posts : savedPosts
  const filtered =
    category === '全部' ? posts : posts.filter((p) => p.category === category)
  const editing = posts.find((p) => p.id === editId)
  function afterSave() {
    setEditId(null)
    setCategory('全部')
    setViewId(null)
  }
  function changeCategory(c) {
    setCategory(c)
    setEditId(null)
    setViewId(null)
  }
  return (
    <main>
      <Header />
      {!local && (
        <nav>
          <button aria-pressed={!remote} onClick={() => setRemote(false)}>
            本地博客
          </button>
          <button aria-pressed={remote} onClick={() => setRemote(true)}>
            服务端文章
          </button>
        </nav>
      )}
      {remote ? (
        <RemotePosts />
      ) : (
        <>
          <LocalForm
            local={local}
            key={editId || 'new'}
            post={editing}
            afterSave={afterSave}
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
                <LocalList
                  local={local}
                  posts={filtered}
                  onOpen={setViewId}
                  onEdit={setEditId}
                  afterRemove={(id) => {
                    if (editId === id) setEditId(null)
                  }}
                />
              )}
            </section>
          </div>
        </>
      )}
    </main>
  )
}

function LocalForm({ local, post, afterSave, onCancel }) {
  const publish = usePostStore((s) => s.publish)
  const update = usePostStore((s) => s.update)
  function save(draft) {
    const actions = local || { publish, update }
    if (post) actions.update(post.id, draft)
    else actions.publish(draft)
    afterSave()
  }
  return <PostForm post={post} onSave={save} onCancel={onCancel} />
}

function LocalList({ local, afterRemove, ...props }) {
  const remove = usePostStore((s) => s.remove)
  function handleRemove(id) {
    if (local) local.remove(id)
    else remove(id)
    afterRemove(id)
  }
  return <PostList {...props} onRemove={handleRemove} />
}
