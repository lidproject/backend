# Авторизация и доступ

Код лежит в двух модулях:

- `src/modules/auth` отвечает на вопрос «кто это»;
- `src/modules/access` отвечает на вопрос «что ему можно».

## Что ставить на роут

| Нужно | Декоратор | Что доступно в методе |
|---|---|---|
| Только вход в систему | `@Protected()` | `@AuthorizedUser()` |
| Профиль, компания не обязательна | `@WithUser()` | `@CurrentUser()` |
| Данные компании | `@CompanyAccess()` | `@CurrentUser()` |
| Данные компании и право на действие | `@CompanyAccess()` и `@Scopes(...)` | `@CurrentUser()` |

```ts
@CompanyAccess()
@Scopes("service:create")
@Post("services")
create(@CurrentUser() user: UserPrivate, @Body() dto: CreateServiceDto) {
  return this.services.create(user.companyId, dto);
}
```

`@CompanyAccess()` можно повесить на контроллер целиком, а `@Scopes()` на отдельные методы.

## Декораторы

| Декоратор | Где лежит | Что делает |
|---|---|---|
| `@Protected()` | auth | Пускает только с действующим access-токеном |
| `@AuthorizedUser()` | auth | Отдаёт данные из токена, без запроса в базу |
| `@WithUser()` | access | Проверяет токен и загружает профиль |
| `@CompanyAccess()` | access | Токен, профиль, компания, локация, права |
| `@CurrentUser()` | access | Отдаёт профиль из базы |
| `@Scopes()` | access | Перечисляет нужные права |

`@AuthorizedUser()` возвращает `{ userId, email }`. Здесь `userId` это **ID аккаунта**, а не пользователя.

```ts
@Protected()
@Post("companies")
create(@AuthorizedUser() auth: { userId: string; email: string }) {}
```

`@Scopes()` без `@CompanyAccess()` ничего не проверяет, и ошибки при этом не будет.

## Гарды

Выполняются в том порядке, в котором перечислены.

| Гард | Что делает | Ошибка |
|---|---|---|
| `AuthGuard` | Проверяет access-токен из `Authorization: Bearer`, пишет `req.user` | 401 |
| `LoadUserGuard` | Загружает профиль из базы в `req.profile` | 403 |
| `CompanyGuard` | Проверяет компанию и локацию | 403, 404 |
| `ScopeGuard` | Проверяет права из `@Scopes()` | 403 |

`req.user.id` это ID аккаунта. ID пользователя лежит в `req.profile.id`.

## Правила доступа

- Без компании роуты с `@CompanyAccess()` недоступны.
- Если в пути есть `:location_id`, локация должна принадлежать компании пользователя, а сам он должен быть к ней привязан.
- Владелец компании (`owner`) имеет доступ ко всем её локациям.
- Если в `@Scopes()` указано несколько прав, нужны все.

## Важно при разработке

- `companyId` берём из `@CurrentUser()`, а не из запроса с фронта.
- Гарды не проверяют ID услуг, записей и сотрудников. В сервисах всегда фильтруем по компании: `where: { id, companyId }`.
- `AuthModule` и `AccessModule` глобальные, в другие модули их импортировать не нужно.
- Права хранятся строками вида `service:create`, `service:update`. У роли `owner` они должны быть прописаны явно.
- `@CurrentUser()` работает только там, где есть `LoadUserGuard`, то есть с `@WithUser()` или `@CompanyAccess()`.
