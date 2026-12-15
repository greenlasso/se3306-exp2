import { useState } from 'react'
import JSX from './Exercise1'
import ES6 from './Exercise2'
import State from './Exercise3'
import Keys from './Exercise4'
import Effects from './Exercise5'
import Size from './Exercise6'

const exercises = [JSX, ES6, State, Keys, Effects, Size]
export default function App() {
  const [index, setIndex] = useState(0)
  const Exercise = exercises[index]
  return (
    <main>
      <nav>
        {[
          'JSX',
          'ES6',
          'useState',
          '列表与 key',
          'useEffect',
          '自定义 Hook',
        ].map((item, i) => (
          <button
            key={item}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {i + 1}. {item}
          </button>
        ))}
      </nav>
      <Exercise />
    </main>
  )
}
