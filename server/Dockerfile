FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Expose port 4000 for the server from the Docker container
EXPOSE 4000 

CMD ["npm", "start"]