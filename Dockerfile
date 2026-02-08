FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
# --registry="https://mirror-npm.runflare.com"
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
