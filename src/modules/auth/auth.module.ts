// import { Module } from "@nestjs/common";
// import { JwtModule } from "@nestjs/jwt";
// import { SettingsModule } from "@/settings/settings.module";
// import { UserModule } from "@/user/user.module";
// import { AuthController } from "./auth.controller";
// import { AuthService } from "./auth.service";
// import { JwtStrategy } from "./strategies/jwt.strategy";
// import { TokenService } from "./token/token.service";
//
// @Module({
// 	imports: [
// 		JwtModule.register({
// 			secret: process.env.JWT_ACCESS_SECRET,
// 			signOptions: { expiresIn: "7d" }
// 		}),
// 		UserModule,
// 		SettingsModule
// 	],
// 	controllers: [AuthController],
// 	providers: [AuthService, JwtStrategy, TokenService],
// 	exports: [AuthService, TokenService]
// })
// export class AuthModule {}
