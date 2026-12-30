import { INestApplication } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import cookieParser from "cookie-parser";

export function setupCookieParser(app: INestApplication, config: ConfigService): void {
	app.use(cookieParser(config.getOrThrow<string>("COOKIE_SECRET")));
}
