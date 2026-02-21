# Stage 1: Builder (for environment variable replacement)
FROM node:18-alpine AS builder

WORKDIR /app

# Copy frontend files
COPY index.html style.css script.js ./

# Use a sed replacement to inject BACKEND_URL at build time by replacing the existing declaration
ARG BACKEND_URL=http://backend:3000
# Replace any existing `const API_URL = ...` line with the required backend URL
RUN sed -i "s|^const API_URL.*|const API_URL = '${BACKEND_URL}';|g" script.js

# Stage 2: Production
FROM nginx:alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Create custom nginx config
RUN echo 'server { \
    listen 80; \
    server_name _; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Create non-root user
RUN addgroup -g 1001 -S nginx-user && \
    adduser -S -D -H -u 1001 nginx-user

# Copy frontend files from builder
COPY --from=builder /app /usr/share/nginx/html

# Set permissions
RUN chown -R nginx-user:nginx-user /usr/share/nginx/html && \
    chown -R nginx-user:nginx-user /var/cache/nginx && \
    chown -R nginx-user:nginx-user /var/log/nginx && \
    touch /var/run/nginx.pid && \
    chown -R nginx-user:nginx-user /var/run/nginx.pid

# Switch to non-root user
USER nginx-user

# Expose port
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
