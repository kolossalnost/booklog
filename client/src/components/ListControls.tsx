import { Search } from 'lucide-react'
import type { BookSort } from '../types/book'

interface ListControlsProps {
  query: string
  sort: BookSort
  visibleCount: number
  totalCount: number
  onQueryChange: (value: string) => void
  onSortChange: (value: BookSort) => void
}

export function ListControls({
  query,
  sort,
  visibleCount,
  totalCount,
  onQueryChange,
  onSortChange,
}: ListControlsProps) {
  return (
    <div className="list-controls">
      <label className="search-field">
        <span className="sr-only">Поиск по названию или автору</span>
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Найти книгу или автора"
        />
      </label>

      <label className="sort-field">
        <span>Сначала</span>
        <select value={sort} onChange={(event) => onSortChange(event.target.value as BookSort)}>
          <option value="newest">новые</option>
          <option value="oldest">старые</option>
          <option value="title">по названию</option>
          <option value="author">по автору</option>
        </select>
      </label>

      <p className="result-count" aria-live="polite">
        {query ? `${visibleCount} из ${totalCount}` : `${totalCount} ${totalCount === 1 ? 'книга' : 'книг'}`}
      </p>
    </div>
  )
}
