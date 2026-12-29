import {
	CanActivate,
	ExecutionContext,
	Injectable
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { SCOPE_KEY } from "../decorator/_scopes.decorator";
import { Request } from "express";
import { forbidden } from "../forbidden";

@Injectable()
export class ScopeGuard implements CanActivate {
	constructor(private readonly reflector: Reflector) {}

	canActivate(ctx: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(SCOPE_KEY, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (!required?.length) return true;

    const req = ctx.switchToHttp().getRequest<Request>();
    const owned = new Set(req.profile?.permissions?.map(p => p.name));

    if (!required.every(s => owned.has(s))) throw forbidden("Недостаточно прав");

    return true;
  // {
  //   status: HttpStatus.FORBIDDEN,
  //   title: "Доступ запрещён!",
  //   description: "У вашей роли отсутствуют разрешения для этого действия.",
  //   details: [
  //     "Ваш аккаунт не обладает нужными правами.",
  //     "Обратитесь к владельцу компании для получения доступа."
  //   ],
  //   recommendations: [
  //     "Проверьте уровень своей роли в настройках аккаунта.",
  //     "Если вы считаете, что это ошибка — свяжитесь с администратором."
  //   ]
  // },

    // {
    //   status: HttpStatus.FORBIDDEN,
    //   title: "Недостаточно прав!",
    //   description: `Для выполнения этого действия требуется одно из следующих разрешений: ${requiredScopes.join(
    //     ", "
    //   )}.`,
    //   details: [
    //     "Вы вошли в систему, но ваша роль не имеет нужных прав.",
    //     "Обратитесь к администратору или владельцу компании."
    //   ],
    //   recommendations: [
    //     "Обновите свои права доступа.",
    //     "Попробуйте выполнить другое действие, доступное вашей роли."
    //   ]
    // },
	}
}
