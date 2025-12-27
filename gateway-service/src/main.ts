import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Set to 3001 to avoid conflict with frontend
  await app.listen(3001);
}

bootstrap();
