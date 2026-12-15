export default function PostItem({ post, onOpen, onEdit, onRemove, busy }) {
  const { id, title, category, summary, content, publishedAt } = post
  return (
    <article>
      <h3>
        <button className="title" onClick={() => onOpen(id)} disabled={busy}>
          {title}
        </button>
      </h3>
      <span className="badge">{category}</span>{' '}
      <time>{publishedAt.slice(0, 10)}</time>
      <p>{summary || content.slice(0, 60)}</p>
      <button disabled={busy} onClick={() => onEdit(id)}>
        编辑
      </button>
      <button disabled={busy} onClick={() => onRemove(id)}>
        删除
      </button>
    </article>
  )
}
