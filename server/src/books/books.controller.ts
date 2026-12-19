import { Body, Controller, Get, Post } from '@nestjs/common';
import { BooksService } from './books.service.js';
import {
  createBookSchema,
  type CreateBookInput,
} from './create-book.schema.js';
import type { Book } from './book.types.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(
    @Body({ schema: createBookSchema }) input: CreateBookInput,
  ): Book {
    return this.booksService.create(input);
  }
}
