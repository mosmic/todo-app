# Use an official node.js runtime as a parent image
FROM node:24-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install the dependencies
RUN npm install

# Copy the rest of the application code to the working directory
COPY . .

# Expose the port that the application will run on
EXPOSE 3000

# Generate the Prisma client at startup (runs with the bind-mounted source),
# then start the server
CMD ["sh", "-c", "npx prisma generate && npx tsx ./src/server.js"]