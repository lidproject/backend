import { AppPage } from "@infra/prisma/generated/enums";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsEnum, ValidateNested } from "class-validator";

export class PageRequestInput {
	@ApiProperty({
		example: "BOOKINGS",
		description: "Название страницы"
	})
	@IsEnum(AppPage)
	page!: AppPage;

	@ApiProperty({
		example: true,
		description: "Название страницы"
	})
	@IsBoolean()
	is_visible!: boolean;
}

export class UpdatePagesRequestInput {
	@ApiProperty({
		type: [PageRequestInput]
	})
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => PageRequestInput)
	pages!: PageRequestInput[];
}
