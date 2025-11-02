# Build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /misa_jan_ui_garden_build_checks

# Copy package files
COPY package*.json ./

# Install ALL dependencies
RUN npm ci && npm cache clean --force

# Copy all source files
COPY . .

# Build Storybook for production
RUN npm run build-storybook

# Production stage
FROM node:20-alpine

# Set working directory
WORKDIR /misa_jan_ui_garden_build_checks

# Install serve globally to serve the static build
RUN npm install -g serve@14.2.0

# Copy built Storybook from builder stage
COPY --from=builder /misa_jan_ui_garden_build_checks/storybook-static ./storybook-static

# Expose port 8018 (changed from 8083)
EXPOSE 8018

# Add labels for container identification
LABEL name="misa_jan_coding_assignment13"
LABEL description="Component Library with Code Quality Checks"
LABEL version="1.0"
LABEL assignment="13"

# Health check to ensure Storybook is running
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8018', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start Storybook on port 8018
CMD ["serve", "-s", "storybook-static", "-l", "8018", "-n"]