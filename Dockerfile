FROM node:24-alpine AS frontend-builder

WORKDIR /app

COPY ./Frontend /app

RUN npm install

RUN npm run build

FROM node:24-alpine

WORKDIR /app

COPY ./Backend /app

RUN npm install --omit=dev

COPY --from=frontend-builder /app/dist /app/public

EXPOSE 3000

CMD ["node", "server.js"]
