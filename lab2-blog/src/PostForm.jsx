import { useState } from 'react'
const empty = { title: '', category: '技术', summary: '', content: '' }
export default function PostForm({ post, onSave, onCancel, busy = false }) {
  const [draft, setDraft] = useState(post || empty)
  function change(e) {
    setDraft({ ...draft, [e.target.name]: e.target.value })
  }
  async function submit(e) {
    e.preventDefault()
    if (!draft.title.trim() || !draft.content.trim()) return
    const saved = await onSave({ ...draft, title: draft.title.trim() })
    if (saved !== false) setDraft(empty)
  }
  return (
    <form onSubmit={submit}>
      <h2>{post ? '编辑文章' : '写文章'}</h2>
      <fieldset disabled={busy}>
        <label>
          标题
          <input name="title" value={draft.title} onChange={change} required />
        </label>
        <label>
          分类
          <select name="category" value={draft.category} onChange={change}>
            <option>技术</option>
            <option>随笔</option>
            <option>生活</option>
          </select>
        </label>
        <label>
          摘要
          <input name="summary" value={draft.summary} onChange={change} />
        </label>
        <label>
          正文
          <textarea
            name="content"
            rows="4"
            value={draft.content}
            onChange={change}
            required
          />
        </label>
        <button type="submit">{post ? '保存修改' : '发布'}</button>
        {post && (
          <button type="button" onClick={onCancel}>
            取消
          </button>
        )}
      </fieldset>
    </form>
  )
}
