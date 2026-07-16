# Use the official Nginx image
FROM nginx:latest

# Remove the default website
RUN rm -rf /usr/share/nginx/html/*

# Copy your website files into Nginx
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]