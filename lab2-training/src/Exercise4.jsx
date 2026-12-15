import { useState } from 'react'
const initial = [{ id: 'A' }, { id: 'B' }, { id: 'C' }]
function List({ useIndex }) {
  const [rows, setRows] = useState(initial)
  return (
    <section>
      <h2>{useIndex ? 'index' : 'id'} 作 key</h2>
      {rows.map((row, index) => (
        <p key={useIndex ? index : row.id}>
          <label>
            {row.id} <input />
          </label>
        </p>
      ))}
      <button onClick={() => setRows(rows.slice(1))}>删除第一项</button>
    </section>
  )
}
export default function Keys() {
  return (
    <>
      <h1>列表与 key</h1>
      <div className="lists">
        <List useIndex={true} />
        <List useIndex={false} />
      </div>
    </>
  )
}
