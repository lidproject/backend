import {
	CanActivate,
	ExecutionContext,
	Injectable
} from "@nestjs/common";
import type { Request } from "express";
import { AccessService } from "../access.service";

@Injectable()
export class CompanyGuard implements CanActivate {
	constructor(private readonly as: AccessService) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const req = context.switchToHttp().getRequest<Request>();
		const { company_id, location_id } = req.params as Record<string, string | undefined>;

		await this.as.assertAccess(req.profile!, company_id, location_id);

		return true;

		// {
		// 	status: HttpStatus.FORBIDDEN,
		// 	title: "Доступ запрещён!",
		// 	description: `Доступ к данному ресурсу ограничен.`,
		// 	details: [
		// 		"Причина может заключаться в следующем:",
		// 		"- Ваш аккаунт или местоположение не соответствуют требованиям компании.",
		// 		"- Вы не являетесь сотрудником нашей организации.",
		// 		"- Ваши права доступа недостаточны для просмотра этого ресурса."
		// 	],
		// 	recommendations: [
		// 		"Проверяйте свою роль перед попыткой повторного входа.",
		// 		"Обратитесь в службу поддержки для консультации."
		// 	]
		// },
	}
}
