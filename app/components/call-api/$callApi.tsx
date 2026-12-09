import { apiClient } from "@/utils/apiClient"
import { signal } from "hono/jsx/signal"

export default function CallApi(props: { name?: string }) {
  const message = signal("")
  const loading = signal(false)

  const fetchPost = async () => {
    loading.value = true
    const res = await apiClient.greet.$get({ query: { name: props.name } })
    if (res.ok) {
      const json = await res.json()
      message.value = json.message
    }
    loading.value = false
  }

  return (
    <>
      <button onClick={fetchPost} disabled={loading}>Fetch</button>
      <button onClick={() => message.value = ""}>Rest</button>
      <br/>
      <span>message: {message}</span>
    </>
  )
}
