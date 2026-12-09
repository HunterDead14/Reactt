import { z } from 'zod'
import type { BookSchema, GenreSchema } from './api/books'

export type Genre = z.infer<typeof GenreSchema>
export type Book = z.infer<typeof BookSchema>

// Значення форми «Запропонувати книжку».
export type Suggestion = {
  title: string
  author: string
  email: string
}

// Жанр у фільтрі: конкретний жанр або 'all' (усі жанри).
export type GenreFilter = Genre | 'all'
