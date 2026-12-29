import { PrismaModule } from "@infra/prisma/prisma.module";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ConfigurationModule } from "@shared/configuration";
import { IS_DEV_ENV } from "./shared/utils/is-dev";
import { StorageModule } from "@infra/storage/storage.module";

@Module({
	imports: [
		ConfigModule.forRoot({
			ignoreEnvFile: !IS_DEV_ENV,
			isGlobal: true,
			envFilePath: [".env", "env.development"]
		}),
		ConfigurationModule,
		PrismaModule,
		StorageModule,
	]
})
export class AppModule {}
