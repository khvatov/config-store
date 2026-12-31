FROM node:22-alpine as development

WORKDIR /app
COPY package*.json .
RUN npm ci
COPY src src
CMD ["npm", "run", "dev"]

FROM node:22-alpine as prod-dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM gcr.io/distroless/nodejs:22 as production
WORKDIR /app
COPY --from=prod-dependencies /app/node_modules ./node_modules
COPY src src
#ENTRYPOINT ["node"]
CMD ["src/index.js"]
