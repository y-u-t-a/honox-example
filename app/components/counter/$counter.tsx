import { signal } from 'hono/jsx/signal'
import { css } from 'hono/css'

const className = css`
  display: flex;
  flex-direction: row;
  gap: 10px;
`

export default function Counter() {
  const count = signal(0)

  return (
    <div>
      <p>{count}</p>
      <div class={className}>
        <button onClick={() => count.value--}>-1</button>
        <button onClick={() => count.value = 0}>reset</button>
        <button onClick={() => count.value++}>+1</button>
      </div>
    </div>
  )
}
