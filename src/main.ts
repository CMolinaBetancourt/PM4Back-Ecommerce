import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const docs = await NestFactory.create(AppModule);
  docs.useGlobalPipes(new ValidationPipe());

  const swaggerDoc = new DocumentBuilder()
    .setTitle('PRUEBAS')
    .setVersion('1.0')
    .setDescription('API DE PRUEBA')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(docs, swaggerDoc);
  SwaggerModule.setup('docs', docs, document);

  await docs.listen(process.env.PORT ?? 3000);
}
bootstrap();
