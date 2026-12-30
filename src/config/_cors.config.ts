import { INestApplication } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

export function setupCors(app: INestApplication, cs: ConfigService): void {
	app.enableCors({
		origin: cs.getOrThrow<string>("ALLOWED_ORIGINS").split(","),
		credentials: true,
		methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
		exposedHeaders: ["Content-Type", "Authorization", "Accept"],
		allowedHeaders: ["Content-Type", "Authorization"]
	});
}
