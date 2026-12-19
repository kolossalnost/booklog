import type { Book, CreateBookInput } from '../types/book'

async function throwIfNotOk(response: Response): Promise<void> {
  if (response.ok) return

  const body: unknown = await response.json().catch(() => null)
  let message = `Сервер вернул ошибку ${response.status}`

  if (body && typeof body === 'object' && 'message' in body) {
    const serverMessage = body.message
    if (Array.isArray(serverMessage)) message = serverMessage.join(', ')
    if (typeof serverMessage === 'string') message = serverMessage
  }

  throw new Error(message)
}

export async function getBooks(signal?: AbortSignal): Promise<Book[]> {
  const response = await fetch('/api/books', { signal })
  await throwIfNotOk(response)
  return (await response.json()) as Book[]
}

export async function createBook(input: CreateBookInput): Promise<Book> {
  const response = await fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  await throwIfNotOk(response)
  return (await response.json()) as Book
}
