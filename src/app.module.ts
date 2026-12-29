import { PrismaModule } from "@infra/prisma/prisma.module";
import { StorageModule } from "@infra/storage/storage.module";
import { AuthModule } from "@modules/auth/auth.module";
import { HealthModule } from "@modules/health/health.module";
import { UserModule } from "@modules/user/user.module";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ConfigurationModule } from "@shared/configuration";
import { IS_DEV_ENV } from "./shared/utils/is-dev";
import { AccessModule } from "@modules/access/access.module";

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
		HealthModule,
		AuthModule,
		UserModule,
		AccessModule,
	]
})
export class AppModule {}
