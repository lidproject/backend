import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthRepo } from "./auth.repo";
import { AuthService } from "./auth.service";
import { TokenService } from "./token.service";

@Global()
@Module({
	imports: [
		JwtModule.registerAsync({
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => ({
				secret: cfg.getOrThrow<string>("JWT_ACCESS_SECRET"),
				signOptions: { expiresIn: "15m" }
			})
		})
	],
	controllers: [AuthController],
	providers: [AuthService, AuthRepo, TokenService],
	exports: [AuthService, TokenService]
})
export class AuthModule {}
