export default function App() {
  const name = '我的博客'
  const posts = ['第一篇', '第二篇', '第三篇']
  return (
    <div className="app">
      <h1>欢迎来到{name}</h1>
      <ul>
        {posts.map((title, index) => (
          <li key={index}>{title}</li>
        ))}
      </ul>
    </div>
  )
}
