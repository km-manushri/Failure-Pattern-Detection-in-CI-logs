# Use official Node.js image
FROM node:18

# Set working directory
WORKDIR /app

# Copy all project files
COPY . .

# Install dependencies
RUN npm install

# Default command (can be overridden)
CMD ["node", "failurePatternDetector.js", "sample_ci_log.txt"]
