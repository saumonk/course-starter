import { useEffect, useRef, useState } from 'react'
import './MemoryGame.css'

const faces = [
  { name: '火箭', icon: '🚀' },
  { name: '卫星', icon: '🛰️' },
  { name: '行星', icon: '🪐' },
  { name: '月球', icon: '🌙' },
  { name: '彗星', icon: '☄️' },
  { name: '太阳', icon: '☀️' },
]

type Game = {
  deck: typeof faces
  open: number[]
  matched: string[]
  moves: number
  message: string
}

function deal(): Game {
  const deck = [...faces, ...faces]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const card = deck[i]
    deck[i] = deck[j]
    deck[j] = card
  }
  return { deck, open: [], matched: [], moves: 0, message: '每次翻开两张牌，找出全部相同的图案。' }
}

export default function MemoryGame() {
  const [game, setGame] = useState(deal)
  const restartButton = useRef<HTMLButtonElement>(null)
  const { deck, open, matched, moves, message } = game
  const complete = matched.length === faces.length

  useEffect(() => {
    if (complete) restartButton.current?.focus()
  }, [complete])

  useEffect(() => {
    if (open.length !== 2) return
    const timeout = window.setTimeout(() => {
      setGame(current => current.open === open
        ? { ...current, open: [], message: '再翻开两张牌，试试下一对。' }
        : current)
    }, 1000)
    return () => window.clearTimeout(timeout)
  }, [open])

  function flip(index: number) {
    setGame(current => {
      const face = current.deck[index].name
      if (current.open.length === 2 || current.open.includes(index) || current.matched.includes(face)) {
        return current
      }
      if (current.open.length === 0) {
        return { ...current, open: [index], message: '记住这张牌，再翻开另一张。' }
      }

      const first = current.open[0]
      const moves = current.moves + 1
      if (current.deck[first].name === face) {
        const matched = [...current.matched, face]
        const message = matched.length === faces.length
          ? `全部配对成功！你用了 ${moves} 步。`
          : `${face}配对成功，已配对 ${matched.length} / ${faces.length}。`
        return { ...current, open: [], matched, moves, message }
      }
      return { ...current, open: [first, index], moves, message: '图案不同，这两张牌即将盖上。' }
    })
  }

  return (
    <section className="section memory-game" id="memory-game" aria-labelledby="memory-title">
      <div className="section__heading">
        <h2 id="memory-title">记忆翻牌</h2>
      </div>
      <div className="memory-game__table">
        <div className="memory-game__controls">
          <p role="status" className="memory-game__message">{message}</p>
          <dl className="memory-game__score">
            <div>
              <dt>已配对</dt>
              <dd>{matched.length}<small> / {faces.length}</small></dd>
            </div>
            <div>
              <dt>步数</dt>
              <dd>{moves}</dd>
            </div>
          </dl>
          <button ref={restartButton} className="hero__action memory-game__restart" type="button" onClick={() => setGame(deal())}>
            <span aria-hidden="true">↻</span>
            {complete ? '再玩一局' : '重新洗牌'}
          </button>
        </div>
        <div className="memory-game__board" role="group" aria-label="翻牌区" aria-describedby="memory-keyboard-help">
          {deck.map((face, index) => {
            const paired = matched.includes(face.name)
            const visible = paired || open.includes(index)
            const label = visible ? face.name + (paired ? '，已配对' : '') : '未翻开'
            return (
              <button
                key={index}
                type="button"
                className="memory-card"
                data-visible={visible}
                data-paired={paired}
                aria-label={`第 ${index + 1} 张牌，${label}`}
                aria-disabled={visible || open.length === 2}
                tabIndex={paired ? -1 : undefined}
                onClick={() => flip(index)}
              >
                <span className="memory-card__inner" aria-hidden="true">
                  <span className="memory-card__back"><span>✦</span></span>
                  <span className="memory-card__front">
                    <span className="memory-card__icon">{face.icon}</span>
                    {face.name}
                    {paired && <span className="memory-card__check">✓</span>}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <p id="memory-keyboard-help" className="memory-game__help">
        用键盘玩时，按 <kbd>Tab</kbd> 向前选择，按 <kbd>Shift</kbd> + <kbd>Tab</kbd> 往回选择。已配对的牌会自动跳过。
        按 <kbd>Enter</kbd> 或空格键翻开选中的牌。通关后，焦点会移到“再玩一局”，按任一翻牌键即可重开。
      </p>
    </section>
  )
}
