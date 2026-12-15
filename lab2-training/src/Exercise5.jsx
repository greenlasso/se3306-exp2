import { useState, useEffect } from 'react'
function Timer() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setSeconds((n) => n + 1), 1000)
    return () => clearInterval(id)
  }, [])
  return <p>计时：{seconds} 秒</p>
}
function Closure({ fixed }) {
  const [count, setCount] = useState(0)
  function delayedAdd() {
    setTimeout(() => {
      if (fixed) setCount((c) => c + 1)
      else {
        console.log('闭包读到', count)
        setCount(count + 1)
      }
    }, 1500)
  }
  return (
    <p>
      {fixed ? '函数式更新' : '闭包旧值'}：{count}{' '}
      <button onClick={delayedAdd}>延时 +1</button>
    </p>
  )
}
export default function Effects() {
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    console.count('不写依赖数组')
  })
  useEffect(() => {
    console.count('空数组')
  }, [])
  useEffect(() => {
    console.count('[count]')
    document.title = '计数：' + count
  }, [count])
  return (
    <>
      <h1>useEffect 练习</h1>
      <button onClick={() => setCount(count + 1)}>计数：{count}</button>
      <button onClick={() => setVisible(!visible)}>
        {visible ? '卸载' : '挂载'}计时器
      </button>
      {visible && <Timer />}
      <Closure fixed={false} />
      <Closure fixed={true} />
    </>
  )
}
