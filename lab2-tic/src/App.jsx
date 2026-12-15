import { useState } from 'react'

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  )
}

function Board({ squares, xIsNext, onPlay }) {
  const winner = calculateWinner(squares)
  function handleClick(i) {
    if (winner || squares[i]) return
    const next = [...squares]
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }
  const status = winner
    ? '胜者：' + winner
    : squares.every(Boolean)
      ? '平局'
      : '下一步：' + (xIsNext ? 'X' : 'O')
  return (
    <div>
      <p role="status">{status}</p>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} value={value} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </div>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
      return squares[a]
  }
  return null
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  function handlePlay(next) {
    const nextHistory = [...history.slice(0, currentMove + 1), next]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }
  return (
    <main>
      <h1>井字棋</h1>
      <div className="game">
        <Board
          squares={history[currentMove]}
          xIsNext={currentMove % 2 === 0}
          onPlay={handlePlay}
        />
        <ol>
          {history.map((_, move) => (
            <li key={move}>
              <button onClick={() => setCurrentMove(move)}>
                {move ? '回到第 ' + move + ' 步' : '回到开局'}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}
