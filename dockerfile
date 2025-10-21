# Use official NGINX image as the base
FROM nginx:latest

# Remove the default NGINX web files
RUN rm -rf /usr/share/nginx/html/*

# Copy all project files into NGINX web directory
COPY src /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets/

# Expose port 80
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]


