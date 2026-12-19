import { BookOpen, SearchX } from 'lucide-react'
import type { Book } from '../types/book'

interface BookListProps {
  books: Book[]
  totalCount: number
  hasQuery: boolean
  onClearSearch: () => void
}

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function BookList({ books, totalCount, hasQuery, onClearSearch }: BookListProps) {
  if (totalCount === 0) {
    return (
      <div className="empty-state">
        <BookOpen size={36} strokeWidth={1.5} aria-hidden="true" />
        <h3>Здесь появится ваша первая книга</h3>
        <p>Заполните форму слева — запись сохранится на сервере и сразу появится в списке.</p>
      </div>
    )
  }

  if (books.length === 0 && hasQuery) {
    return (
      <div className="empty-state">
        <SearchX size={36} strokeWidth={1.5} aria-hidden="true" />
        <h3>Ничего не найдено</h3>
        <p>Попробуйте другое название или фамилию автора.</p>
        <button className="text-button" type="button" onClick={onClearSearch}>
          Очистить поиск
        </button>
      </div>
    )
  }

  return (
    <ol className="book-list">
      {books.map((book) => (
        <li key={book.id} className="book-item">
          <span className="book-number" aria-hidden="true">
            {String(book.id).padStart(2, '0')}
          </span>
          <div className="book-copy">
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </div>
          <time dateTime={book.createdAt}>{dateFormatter.format(new Date(book.createdAt))}</time>
        </li>
      ))}
    </ol>
  )
}
