import "reflect-metadata";
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import { AppModule } from "./app.module";
import { environment } from "./config/environment";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
  });
  app.use(helmet());
  app.useBodyParser("json", { limit: "1mb" });
  app.useBodyParser("urlencoded", { extended: false, limit: "1mb" });
  app.enableCors({
    origin: [new URL(environment.APPLICATION_URL).origin],
    credentials: false,
    methods: ["GET", "OPTIONS"],
  });
  app.setGlobalPrefix("api/v1");
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const openApiConfig = new DocumentBuilder()
    .setTitle("DevPilot AI API")
    .setDescription("Versioned API for the DevPilot AI developer intelligence platform.")
    .setVersion("0.1.0")
    .build();
  const document = SwaggerModule.createDocument(app, openApiConfig);
  SwaggerModule.setup("api/docs", app, document);

  await app.listen(environment.PORT, "0.0.0.0");
}

void bootstrap();
