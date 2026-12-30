import { applyDecorators, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@modules/auth/guard";
import { LoadUserGuard } from "../guard";

export const WithUser = () => applyDecorators(UseGuards(AuthGuard, LoadUserGuard));
