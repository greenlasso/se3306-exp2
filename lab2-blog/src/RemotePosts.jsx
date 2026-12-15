import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  listPosts,
  createPost,
  getPost,
  updatePost,
  deletePost,
} from './api/posts'
import PostForm from './PostForm'
import PostList from './PostList'
import CategoryFilter from './CategoryFilter'
import PostDetail from './PostDetail'

function Detail({ id, onClose }) {
  const query = useQuery({ queryKey: ['post', id], queryFn: () => getPost(id) })
  if (query.isPending) return <p>加载中…</p>
  if (query.isError || !query.data)
    return (
      <p role="alert">
        无法加载文章 <button onClick={onClose}>返回列表</button>
      </p>
    )
  return <PostDetail post={query.data} onClose={onClose} />
}

export default function RemotePosts() {
  const [category, setCategory] = useState('全部')
  const [editId, setEditId] = useState(null)
  const [viewId, setViewId] = useState(null)
  const qc = useQueryClient()
  const queryKey = category === '全部' ? ['posts'] : ['posts', category]
  const {
    data: posts,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey,
    queryFn: () => listPosts(category),
    staleTime: 30000,
  })
  const refresh = () => qc.invalidateQueries({ queryKey: ['posts'] })
  const addPost = useMutation({
    mutationFn: createPost,
    async onMutate(post) {
      await qc.cancelQueries({ queryKey: ['posts'] })
      const target = category === post.category ? queryKey : ['posts']
      const prev = qc.getQueryData(target)
      qc.setQueryData(target, (old) => [post, ...(old || [])])
      if (category !== '全部' && category !== post.category) setCategory('全部')
      return { prev, queryKey: target }
    },
    onError: (_error, _post, ctx) => {
      if (ctx) qc.setQueryData(ctx.queryKey, ctx.prev)
    },
    onSettled: refresh,
  })
  const change = useMutation({
    mutationFn: ({ id, post }) =>
      post ? updatePost(id, post) : deletePost(id),
    onSuccess: (_, vars) => {
      qc.removeQueries({ queryKey: ['post', vars.id] })
      setEditId(null)
      return refresh()
    },
  })
  const busy = addPost.isPending || change.isPending
  if (isPending)
    return (
      <section role="status">
        加载中…
        <div className="skeleton" />
      </section>
    )
  if (isError && !posts) return <p role="alert">出错了：{error.message}</p>
  const editing = posts.find((p) => p.id === editId)
  async function save(post) {
    setViewId(null)
    addPost.reset()
    change.reset()
    try {
      if (editing) await change.mutateAsync({ id: editId, post })
      else {
        await addPost.mutateAsync({
          ...post,
          id: crypto.randomUUID(),
          publishedAt: new Date().toISOString(),
        })
      }
      return true
    } catch {
      return false
    }
  }
  return (
    <>
      {import.meta.env.PROD && <p>线上使用模拟数据，刷新后恢复示例文章。</p>}
      <PostForm
        key={editId || 'new'}
        post={editing}
        onSave={save}
        onCancel={() => setEditId(null)}
        busy={busy}
      />
      {addPost.isError && (
        <p role="alert">发布失败，已回滚：{addPost.error.message}</p>
      )}
      {change.isError && <p role="alert">操作失败：{change.error.message}</p>}
      <div className="layout">
        <CategoryFilter
          category={category}
          busy={busy}
          onChange={(c) => {
            setCategory(c)
            setEditId(null)
            setViewId(null)
          }}
        />
        <section>
          {viewId ? (
            <Detail id={viewId} onClose={() => setViewId(null)} />
          ) : (
            <PostList
              posts={posts}
              busy={busy}
              onOpen={setViewId}
              onEdit={setEditId}
              onRemove={(id) => change.mutate({ id })}
            />
          )}
        </section>
      </div>
    </>
  )
}
