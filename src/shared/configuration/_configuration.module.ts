import { Global, Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ConfigurationService } from "./_configuration.service";

@Global()
@Module({
	providers: [ConfigurationService],
	exports: [ConfigurationService]
})
export class ConfigurationModule {}
