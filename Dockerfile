FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY docs/ /usr/share/nginx/html/jeanes/
EXPOSE 80
