import { Injectable } from '@nestjs/common';
import type { Book } from './book.types.js';
import type { CreateBookInput } from './create-book.schema.js';

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books.map((book) => ({ ...book }));
  }

  create(input: CreateBookInput): Book {
    const book: Book = {
      id: this.nextId++,
      title: input.title,
      author: input.author,
      createdAt: new Date().toISOString(),
    };

    this.books.push(book);
    return { ...book };
  }
}
