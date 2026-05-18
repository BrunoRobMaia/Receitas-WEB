FROM node:22.12.0-alpine AS builder

WORKDIR /app

RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN pnpm build

FROM node:22.12.0-alpine AS runner

RUN npm install -g serve

COPY --from=builder /app/dist /app/dist

EXPOSE 4000

CMD ["serve", "-s", "/app/dist", "-l", "4000", "--single"]