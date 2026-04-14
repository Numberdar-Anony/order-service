FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY app/ ./app/
EXPOSE 5002
CMD ["node", "app/index.js"]