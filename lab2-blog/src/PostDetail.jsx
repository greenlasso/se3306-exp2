export default function PostDetail({ post, onClose }) {
  if (!post) return null
  return (
    <article>
      <h2>{post.title}</h2>
      <span className="badge">{post.category}</span>{' '}
      <time>{post.publishedAt.slice(0, 10)}</time>
      <p className="content">{post.content}</p>
      <button onClick={onClose}>返回列表</button>
    </article>
  )
}
