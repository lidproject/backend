// import { Module } from "@nestjs/common";
// import { JwtModule } from "@nestjs/jwt";
// import { AuthModule } from "@/auth/auth.module";
// import { LocationModule } from "@/location/location.module";
// import { MailModule } from "@/mail/mail.module";
// import { RoleModule } from "@/role/role.module";
// import { ScheduleModule } from "@/schedule/schedule.module";
// import { SettingsModule } from "@/settings/settings.module";
// import { UserModule } from "@/user/user.module";
// import { EmployeeController } from "./employee.controller";
// import { EmployeeService } from "./employee.service";
//
// @Module({
// 	imports: [
// 		UserModule,
// 		LocationModule,
// 		AuthModule,
// 		RoleModule,
// 		JwtModule.register({
// 			secret: process.env.JWT_ACCESS_SECRET,
// 			signOptions: { expiresIn: "7d" }
// 		}),
// 		MailModule,
// 		SettingsModule,
// 		ScheduleModule
// 	],
// 	controllers: [EmployeeController],
// 	providers: [EmployeeService]
// })
// export class EmployeeModule {}
