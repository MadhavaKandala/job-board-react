# Build stage
FROM node:20-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Production stage
FROM nginx:stable-alpine

COPY --from=build /app/dist /usr/share/nginx/html
# Copy custom nginx config if needed, or use default
# EXPOSE 80

# For this task, we can serve on 3000 as requested by using nginx on 3000
RUN sed -i 's/listen \(.*\)80;/listen 3000;/' /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
