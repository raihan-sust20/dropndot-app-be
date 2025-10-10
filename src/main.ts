import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:3000', // Allow requests only from this frontend URL
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips properties that are not defined in the DTO
      transform: true, // Automatically converts payloads to DTO instances
      forbidNonWhitelisted: true, // Throws an error if extra properties are sent
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Client Management API')
    .setDescription('The API documentation for managing client data.')
    .setVersion('1.0')
    .addTag('clients') // Used to group client-related endpoints
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document); // Access at http://localhost:<port>/api/docs


  const port = process.env.PORT || 5001;
  await app.listen(port);

  console.log('port', process.env.PORT);
  console.log('App listening on port ', port);
}
bootstrap();