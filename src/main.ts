import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const openApiConfig = new DocumentBuilder()
    .setTitle('Exercise 03 API')
    .setDescription('API desenvolvida para a Atividade 03.')
    .setVersion('1.0')
    .build();
  const openApiDocument = SwaggerModule.createDocument(app, openApiConfig);

  app.use('/docs', apiReference({ content: openApiDocument }));
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
