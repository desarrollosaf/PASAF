# Etapa 1: compilar la app Angular
FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG BASE_HREF=/saf26/

RUN npx ng build \
    --configuration production \
    --base-href ${BASE_HREF}

# Etapa 2: servir los archivos con nginx
FROM nginx:alpine

COPY --from=build /app/dist/PASaf/browser /usr/share/nginx/html/saf26
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
