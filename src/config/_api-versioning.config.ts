import { INestApplication, VersioningType } from "@nestjs/common";

export function setupApiVersioning(app: INestApplication): void {
	app.enableVersioning({
		type: VersioningType.URI,
		defaultVersion: ["1"]
	});
}
