FROM node:26.7-alpine AS base

WORKDIR /app

RUN apk add --no-cache openssl && npm install -g corepack && corepack enable

COPY package.json yarn.lock .yarnrc.yml ./

RUN --mount=type=cache,target=/root/.yarn/berry/cache \
    yarn install --immutable


FROM base AS dev
ENV NODE_ENV=dev

COPY . .

RUN POSTGRES_DATABASE_URL=postgres://x:x@localhost:5432/x \
    yarn prisma generate --config prisma7.config.ts

EXPOSE 8080

CMD ["yarn", "start:docker"]


FROM dev AS migrate-dev
CMD ["yarn", "db:deploy"]


FROM base AS build

COPY . .

RUN POSTGRES_DATABASE_URL=postgres://x:x@localhost:5432/x \
    yarn prisma generate --config prisma7.config.ts
RUN yarn build


FROM build AS migrate
CMD ["yarn", "db:deploy"]


FROM base AS deps

RUN yarn workspaces focus --production


FROM node:26.7-alpine AS production
ENV NODE_ENV=production

WORKDIR /app

COPY --chown=node:node package.json ./
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist

USER node
EXPOSE 8080

CMD ["node", "dist/main.js"]
