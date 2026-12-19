export interface Book {
  id: number
  title: string
  author: string
  createdAt: string
}

export interface CreateBookInput {
  title: string
  author: string
}

export type BookSort = 'newest' | 'oldest' | 'title' | 'author'
