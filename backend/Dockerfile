# Stage 1: Build stage
FROM node:18-alpine AS build

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# Stage 2: Production stage
FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --only=production

# Copy only the compiled/source files needed
COPY --from=build /usr/src/app/server.js ./

EXPOSE 3000

# Run with non-root user for better security
USER node

CMD ["node", "server.js"]
