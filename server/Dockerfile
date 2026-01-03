FROM node:18-slim
WORKDIR /app

# Install app dependencies
COPY package.json package-lock.json* ./
RUN npm install --production

# Copy app
COPY . .

# Run migrations and start
EXPOSE 4000
CMD ["sh", "-c", "npm run migrate && node index.js"]
