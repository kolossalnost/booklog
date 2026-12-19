import { useCallback, useEffect, useMemo, useState } from 'react'
import { LibraryBig, RefreshCw } from 'lucide-react'
import './App.css'
import { createBook, getBooks } from './api/books'
import { BookForm } from './components/BookForm'
import { BookList } from './components/BookList'
import { ListControls } from './components/ListControls'
import type { Book, BookSort, CreateBookInput } from './types/book'

type LoadState = 'loading' | 'ready' | 'error'

export default function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<BookSort>('newest')

  const loadBooks = useCallback(async (signal?: AbortSignal) => {
    setLoadState('loading')
    setLoadError(null)
    try {
      const data = await getBooks(signal)
      setBooks(data)
      setLoadState('ready')
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setLoadError(
        error instanceof Error
          ? `Не удалось загрузить журнал. ${error.message}`
          : 'Не удалось загрузить журнал.',
      )
      setLoadState('error')
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void loadBooks(controller.signal)
    return () => controller.abort()
  }, [loadBooks])

  async function addBook(input: CreateBookInput): Promise<boolean> {
    setIsSaving(true)
    setSaveError(null)
    setNotice(null)
    try {
      const created = await createBook(input)
      setBooks((current) => [...current, created])
      setNotice(`«${created.title}» добавлена в журнал.`)
      return true
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? `Запись не добавлена. ${error.message}`
          : 'Запись не добавлена. Проверьте соединение с сервером.',
      )
      return false
    } finally {
      setIsSaving(false)
    }
  }

  const visibleBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('ru-RU')
    const filtered = normalizedQuery
      ? books.filter((book) =>
          `${book.title} ${book.author}`.toLocaleLowerCase('ru-RU').includes(normalizedQuery),
        )
      : [...books]

    return filtered.sort((a, b) => {
      if (sort === 'oldest') return a.id - b.id
      if (sort === 'title') return a.title.localeCompare(b.title, 'ru')
      if (sort === 'author') return a.author.localeCompare(b.author, 'ru')
      return b.id - a.id
    })
  }, [books, query, sort])

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Книжный журнал — на главную">
          <LibraryBig size={26} strokeWidth={1.7} aria-hidden="true" />
          <span>Книжный журнал</span>
        </a>
        <p>Личная коллекция · React + NestJS</p>
      </header>

      <main>
        <section className="hero" aria-labelledby="page-title">
          <p className="hero-kicker">Читать. Запоминать. Возвращаться.</p>
          <h1 id="page-title">Книги, которые остаются с вами.</h1>
          <p className="hero-description">
            Соберите собственный каталог: добавьте название и автора, найдите нужную запись
            и расположите книги в удобном порядке.
          </p>
        </section>

        <div className="workspace">
          <BookForm onAdd={addBook} isSaving={isSaving} serverError={saveError} />

          <section className="collection-panel" aria-labelledby="collection-title">
            <div className="section-heading">
              <span className="section-index">02</span>
              <div>
                <p className="section-kicker">Ваша коллекция</p>
                <h2 id="collection-title">На полке</h2>
              </div>
            </div>

            {loadState === 'ready' && (
              <ListControls
                query={query}
                sort={sort}
                visibleCount={visibleBooks.length}
                totalCount={books.length}
                onQueryChange={setQuery}
                onSortChange={setSort}
              />
            )}

            <div className="collection-content" aria-busy={loadState === 'loading'}>
              {loadState === 'loading' && (
                <div className="loading-state" role="status">
                  <RefreshCw className="spin" size={26} aria-hidden="true" />
                  <p>Загружаем ваш журнал…</p>
                </div>
              )}

              {loadState === 'error' && (
                <div className="empty-state error-state" role="alert">
                  <h3>Сервер недоступен</h3>
                  <p>{loadError}</p>
                  <p>Запустите NestJS и повторите загрузку.</p>
                  <button className="retry-button" type="button" onClick={() => void loadBooks()}>
                    <RefreshCw size={17} aria-hidden="true" />
                    Повторить загрузку
                  </button>
                </div>
              )}

              {loadState === 'ready' && (
                <BookList
                  books={visibleBooks}
                  totalCount={books.length}
                  hasQuery={Boolean(query.trim())}
                  onClearSearch={() => setQuery('')}
                />
              )}
            </div>
          </section>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {notice}
        </p>
        {notice && <p className="success-toast">{notice}</p>}
      </main>

      <footer>
        <p>Записи хранятся в памяти NestJS и очищаются после перезапуска сервера.</p>
        <span>Домашнее задание 6 · TypeScript</span>
      </footer>
    </div>
  )
}
