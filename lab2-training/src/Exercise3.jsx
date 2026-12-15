import { useState } from 'react'
export default function State() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')
  const [on, setOn] = useState(true)
  const [items, setItems] = useState([{ id: '1', name: '第一项' }])
  return (
    <>
      <h1>useState 练习</h1>
      <p>
        计数：{count} <button onClick={() => setCount(count + 1)}>+1</button>
      </p>
      <label>
        输入文字{' '}
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>{text}</p>
      <button onClick={() => setOn(!on)}>{on ? '开' : '关'}</button>
      <h2>数组增删改</h2>
      <button
        onClick={() =>
          setItems([
            ...items,
            { id: crypto.randomUUID(), name: text || '新项目' },
          ])
        }
      >
        添加
      </button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name}
            <button
              onClick={() =>
                setItems(
                  items.map((p) =>
                    p.id === item.id ? { ...p, name: text || '已修改' } : p,
                  ),
                )
              }
            >
              修改
            </button>
            <button
              onClick={() => setItems(items.filter((p) => p.id !== item.id))}
            >
              删除
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
