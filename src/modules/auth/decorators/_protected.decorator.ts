import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../guard";

export const Protected = () => applyDecorators(UseGuards(AuthGuard));
