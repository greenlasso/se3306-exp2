import { useState, useEffect } from 'react'
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })
  useEffect(() => {
    function resize() {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])
  return size
}
export default function Size() {
  const { width, height } = useWindowSize()
  return (
    <>
      <h1>窗口大小</h1>
      <p>
        宽度：{width} px，高度：{height} px
      </p>
    </>
  )
}
