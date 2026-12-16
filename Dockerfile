
# Stage 1: Install dependencies
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev


# Stage 2: Production image
FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production

# Copy dependencies
COPY --from=dependencies /app/node_modules ./node_modules

# Copy application files
COPY package.json ./
COPY server.js ./
COPY index.html ./

# Run as non-root user
USER node

EXPOSE 3000

CMD ["npm", "start"]
