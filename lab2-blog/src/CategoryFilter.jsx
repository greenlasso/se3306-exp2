export default function CategoryFilter({ category, onChange, posts, busy }) {
  return (
    <aside>
      <h2>分类</h2>
      {['全部', '技术', '随笔', '生活'].map((c) => (
        <button
          key={c}
          disabled={busy}
          aria-pressed={category === c}
          onClick={() => onChange(c)}
        >
          {c}
          {posts &&
            ' (' +
              (c === '全部'
                ? posts.length
                : posts.filter((p) => p.category === c).length) +
              ')'}
        </button>
      ))}
    </aside>
  )
}
