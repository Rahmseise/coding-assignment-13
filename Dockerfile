# Use Node.js LTS version
FROM node:24.7.0

# Set working directory
WORKDIR /misa_jan_ui_garden

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose port 8083
EXPOSE 8083

# Start Storybook on port 8083
CMD ["npm", "run", "storybook", "--", "--port", "8083", "--host", "0.0.0.0", "--no-open"]