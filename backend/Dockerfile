# backend/Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

ARG PRISMA_SCHEMA=prisma/schema.prisma
ENV PRISMA_SCHEMA=${PRISMA_SCHEMA}

RUN npx prisma generate --schema ${PRISMA_SCHEMA}

EXPOSE 4000

CMD ["sh", "-c", "npx prisma db push --schema ${PRISMA_SCHEMA} && node src/utils/seed.js && node src/index.js"]
