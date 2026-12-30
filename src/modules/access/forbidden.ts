import { ForbiddenException } from "@nestjs/common";

export const forbidden = (detail = "У вас нет доступа к этому ресурсу") =>
	new ForbiddenException({ title: "Доступ запрещен", detail });
