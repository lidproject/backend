import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import {
	setupApiVersioning,
	setupCookieParser,
	setupCors,
	setupGlobalPipes,
	swaggerConfig
} from "./config";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService);

	setupApiVersioning(app);

	setupCookieParser(app, config);

	setupGlobalPipes(app);
	swaggerConfig(app);
	setupCors(app, config);

	const port = config.getOrThrow<number>("HTTP_PORT");

	await app.listen(port);
}

void bootstrap();
