import { useState, useEffect } from 'react'

export default function Blog({ posts, ready }) {
  if (!ready) return <p>加载中…</p>
  const [count, setCount] = useState(posts.length)
  useEffect(() => { document.title = '文章数：' + count }, [])
  return <div>
    <input placeholder="标题" />
    <button onClick={() => setCount(count+1)}>发布</button>
    {posts.map((post,i) => <p key={i} dangerouslySetInnerHTML={{__html:post.title}} />)}
  </div>
}
