import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'

const books: Book[] = [
  {
    id: 'shadows',
    title: 'Тіні забутих предків',
    author: 'Михайло Коцюбинський',
    year: 1911,
    genre: 'novel',
  },
  {
    id: 'city',
    title: 'Місто',
    author: "Валер'ян Підмогильний",
    year: 1928,
    genre: 'novel',
  },
  {
    id: 'hobbit',
    title: 'Гобіт',
    author: 'Дж. Р. Р. Толкін',
    year: 1937,
    genre: 'fantasy',
  },
  {
    id: 'cosmos',
    title: 'Космос',
    author: 'Карл Саган',
    year: 1980,
    genre: 'science',
  },
  {
    id: 'gates-of-europe',
    title: 'Брама Європи',
    author: 'Сергій Плохій',
    year: 2015,
    genre: 'history',
  },
]

function titles(result: Book[]): string[] {
  return result.map((book) => book.title)
}

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    expect(titles(filterBooks(books, 'обіт', 'all'))).toEqual(['Гобіт'])
  })

  it('знаходить книжку за частиною імені автора', () => {
    expect(titles(filterBooks(books, 'Саган', 'all'))).toEqual(['Космос'])
  })

  it('не залежить від регістру пошуку', () => {
    expect(titles(filterBooks(books, 'КОСМОС', 'all'))).toEqual(['Космос'])
  })

  it('залишає лише книжки обраного жанру', () => {
    expect(titles(filterBooks(books, '', 'fantasy'))).toEqual(['Гобіт'])
  })

  it('застосовує пошук і жанр разом', () => {
    expect(titles(filterBooks(books, 'Місто', 'novel'))).toEqual(['Місто'])
  })

  it('повертає всі книжки для порожнього пошуку і всіх жанрів', () => {
    expect(titles(filterBooks(books, '', 'all'))).toEqual(titles(books))
  })
})
