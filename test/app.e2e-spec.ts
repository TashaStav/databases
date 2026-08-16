import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('TasksController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api/tasks (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/tasks')
      .expect(200);
  });

  it('/api/tasks/:id (GET)', async () => {
    const createResponse = await request(app.getHttpServer())
      .post('/api/tasks')
      .send({
        title: 'Задача',
      })
      .expect(201);

    const taskId = createResponse.body.id;

    const response = await request(app.getHttpServer())
      .get(`/api/tasks/${taskId}`)
      .expect(200);

    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('title');
    expect(response.body).toHaveProperty('completed');

    await request(app.getHttpServer())
      .delete(`/api/tasks/${taskId}`)
      .expect(200);
  });

  afterEach(async () => {
    await app.close();
  });
});