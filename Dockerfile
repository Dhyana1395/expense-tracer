FROM node:18-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY client/package.json client/package.json
RUN cd client && npm install
COPY . .
RUN cd client && npm run build
EXPOSE 3000
CMD ["node", "server/index.js"]