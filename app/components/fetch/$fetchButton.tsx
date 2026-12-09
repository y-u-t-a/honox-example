import { signal, effect } from "hono/jsx/signal"

export default function FetchButton() {

  const res = signal<any>(null)
  const id = signal(1)
  const loading = signal(false)

  const changeId = () => {
    id.value = Math.floor(Math.random() * 99) + 1
  }

  const fetchPost = async () => {
    loading.value = true
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id.value}`)
    const data = await response.json()
    res.value = data
    loading.value = false
  }

  effect(() => {
    fetchPost()
  })

  return (
    <>
      <button onClick={changeId} disabled={loading.value}>Fetch</button>
      <pre>
        {
          loading.value
            ? "loading..."
            : JSON.stringify(res.value, null, 2)
        }
      </pre>
    </>
  )
}
