FROM node:18-alpine

# Set working directory
WORKDIR /app

# Expose the port the app runs on
EXPOSE 3000

# The command to run the development server.
# The shell form is used to ensure PATH resolution for npx.
# The --host flag is crucial for Docker networking.
CMD npm run dev -- --host 0.0.0.0
