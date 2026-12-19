import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';

describe('Books API', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('returns an empty server list', async () => {
    await request(app.getHttpServer()).get('/books').expect(200).expect([]);
  });

  it('creates a book and returns it in the next GET', async () => {
    const input = { title: '  Мастер и Маргарита  ', author: '  Михаил Булгаков  ' };
    const response = await request(app.getHttpServer())
      .post('/books')
      .send(input)
      .expect(201);

    expect(response.body).toMatchObject({
      id: 1,
      title: 'Мастер и Маргарита',
      author: 'Михаил Булгаков',
    });
    expect(response.body.createdAt).toEqual(expect.any(String));

    const list = await request(app.getHttpServer()).get('/books').expect(200);
    expect(list.body).toEqual([response.body]);
  });

  it.each(['', '   '])('rejects an empty title %p without changing the list', async (title) => {
    await request(app.getHttpServer())
      .post('/books')
      .send({ title, author: 'Автор' })
      .expect(400);

    await request(app.getHttpServer()).get('/books').expect(200).expect([]);
  });

  it('rejects a blank author without changing the list', async () => {
    await request(app.getHttpServer())
      .post('/books')
      .send({ title: 'Книга', author: '   ' })
      .expect(400);

    await request(app.getHttpServer()).get('/books').expect(200).expect([]);
  });
});
