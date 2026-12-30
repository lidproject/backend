import { PrismaService } from "@infra/prisma/prisma.service";
import { Injectable } from "@nestjs/common";
import { UpdatePagesRequestInput } from "./dto/_page-request.input";

@Injectable()
export class SettingsService {
	constructor(private readonly prisma: PrismaService) {}

	public async createSetting(userId: string) {
		await this.prisma.settings.create({
			data: { userId }
		});
	}

	private async findById(userId: string) {
		const setting = await this.prisma.settings.findUnique({
			where: { userId },
			select: { id: true }
		});

		return setting;
	}

	public async pageVisible(dto: UpdatePagesRequestInput, userId: string) {
		const settings = await this.findById(userId);

		if (!settings) return;

		const pages = await Promise.all(
			dto.pages.map(({ page, is_visible }) =>
				this.prisma.pageVisibility.upsert({
					where: {
						settingsId_page: {
							settingsId: settings?.id,
							page
						}
					},
					update: { isVisible: is_visible },
					create: {
						settingsId: settings?.id,
						page,
						isVisible: is_visible
					},
					select: {
						page: true,
						isVisible: true
					}
				})
			)
		);

		return pages.map(p => ({ page: p.page, is_visible: p.isVisible }));
	}
}
