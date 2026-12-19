import { useState, type FormEvent } from 'react'
import { BookPlus } from 'lucide-react'
import type { CreateBookInput } from '../types/book'

interface BookFormProps {
  onAdd: (input: CreateBookInput) => Promise<boolean>
  isSaving: boolean
  serverError: string | null
}

export function BookForm({ onAdd, isSaving, serverError }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    const cleanAuthor = author.trim()

    if (!cleanTitle || !cleanAuthor) {
      setValidationError('Введите название книги и имя автора без одних пробелов.')
      return
    }

    setValidationError(null)
    const created = await onAdd({ title: cleanTitle, author: cleanAuthor })
    if (created) {
      setTitle('')
      setAuthor('')
    }
  }

  return (
    <section className="entry-panel" aria-labelledby="entry-title">
      <div className="section-heading">
        <span className="section-index">01</span>
        <div>
          <p className="section-kicker">Новая запись</p>
          <h2 id="entry-title">Добавить книгу</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="book-title">Название</label>
          <input
            id="book-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Например, «Маленький принц»"
            maxLength={160}
            autoComplete="off"
            disabled={isSaving}
          />
        </div>

        <div className="field">
          <label htmlFor="book-author">Автор</label>
          <input
            id="book-author"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder="Антуан де Сент-Экзюпери"
            maxLength={120}
            autoComplete="off"
            disabled={isSaving}
          />
        </div>

        {(validationError || serverError) && (
          <p className="form-message error-message" role="alert">
            {validationError || serverError}
          </p>
        )}

        <button className="primary-button" type="submit" disabled={isSaving}>
          <BookPlus size={19} aria-hidden="true" />
          {isSaving ? 'Сохраняем…' : 'Добавить в журнал'}
        </button>
      </form>
      <p className="form-note">Оба поля обязательны. Пробелы по краям удаляются автоматически.</p>
    </section>
  )
}
