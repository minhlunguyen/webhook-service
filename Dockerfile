FROM node:20-alpine AS nodejs
RUN apk add cmake
RUN apk upgrade libssl3 libcrypto3

FROM nodejs AS development
WORKDIR /app
ARG NODE_ENV=development
ENV NODE_ENV=${NODE_ENV}
COPY . .
COPY .env.example ./.env
RUN npm install
EXPOSE 3002

FROM development AS builder
RUN npm run build

FROM nodejs AS prod-base
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
COPY .env.prod ./.env

FROM prod-base AS production
ENV CLI_ENV=./dist/cli.js
EXPOSE 3002
CMD ["npm", "run", "start:prod"]