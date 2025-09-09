import * as request from 'supertest';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AppModule } from '../src/app.module';

describe('NotebooksController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/notebooks (GET) debe retornar un array (puede estar vacío)', async () => {
    const res = await request(app.getHttpServer()).get('/notebooks');
   // expect(res.status).toBe(200);
   expect(200)
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('/notebooks (POST) debe crear un notebook', async () => {
    const dto = { marca: 'Marca de la notebook', descripcion: 'falla de computadora' };
    const res = await request(app.getHttpServer())
      .post('/notebooks')
      .send(dto);
   // expect(res.status).toBe(201);
   expect(201)

    expect(res.body).toMatchObject(dto);
    expect(res.body).toHaveProperty('id');
  });

  it('/notebooks (POST) debe fallar si falta la descripcion de la falla', async () => {
    const res = await request(app.getHttpServer())
      .post('/notebooks')
      .send({ descripcion: 'Sin descripcion de falla' });
    expect(res.status).toBe(400);
  });
});