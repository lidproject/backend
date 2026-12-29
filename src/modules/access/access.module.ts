import { UserModule } from "@modules/user/user.module";
import { Global, Module } from "@nestjs/common";
import { AccessService } from "./access.service";

@Global()
@Module({
	imports: [UserModule],
	providers: [AccessService],
	exports: [AccessService, UserModule]
})
export class AccessModule {}
