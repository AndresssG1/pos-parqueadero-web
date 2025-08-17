FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm i --legacy-peer-deps || true
COPY . .
RUN npm run build || true

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
