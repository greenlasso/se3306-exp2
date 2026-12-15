import { useState, useEffect } from 'react'

function TitleForm({ onPublish }) {
  const [title, setTitle] = useState('')
  return <form onSubmit={e=>{
    e.preventDefault()
    if (!title.trim()) return
    onPublish(title.trim())
    setTitle('')
  }}>
    <label>标题<input value={title} onChange={e=>setTitle(e.target.value)}/></label>
    <button type="submit">发布</button>
  </form>
}

export default function Blog({ posts, ready, onPublish }) {
  const count = posts.length
  useEffect(() => { if (ready) document.title = '文章数：' + count }, [ready, count])
  if (!ready) return <p>加载中…</p>
  return <div>
    <TitleForm onPublish={onPublish}/>
    {posts.map(post => <p key={post.id}>{post.title}</p>)}
  </div>
}
