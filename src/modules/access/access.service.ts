import { PrismaService } from "@infra/prisma/prisma.service";
import { UserPrivate } from "@modules/user/types/user.type";
import { Injectable, NotFoundException } from "@nestjs/common";
import { forbidden } from "./forbidden";

@Injectable()
export class AccessService {
	constructor(private readonly prisma: PrismaService) {}

	async assertAccess(user: UserPrivate, companyId?: string, locationId?: string) {
		if (!user.companyId) throw forbidden("Вы не состоите в компании");
		if (companyId && companyId !== user.companyId) throw forbidden();

		if (!locationId) return;

		const location = await this.prisma.location.findFirst({
			where: { id: locationId, companyId: user.companyId },
			select: { users: { where: { userId: user.id }, select: { userId: true } } }
		});
		if (!location) throw new NotFoundException("Локация не найдена");

		const isOwner = user.role?.name === "owner";
		if (!isOwner && !location.users.length) throw forbidden("Вы не работаете в этой локации");
	}
}
