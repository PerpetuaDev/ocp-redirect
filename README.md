# OCP Redirect Service

A simple Express.js service to redirect old OCP URLs to the new website.

## Setup

1. Update the `NEW_SITE_URL` in `server.js` with your actual new OCP website URL
2. Modify the `redirectMappings` object to match your specific URL structure
3. Install dependencies: `npm install`
4. Run locally: `npm start`

## Deployment on Digital Ocean

### Option 1: App Platform (Recommended)
1. Push this code to a Git repository
2. Create a new App on Digital Ocean App Platform
3. Connect your Git repository
4. Set environment variables if needed
5. Deploy

### Option 2: Droplet with Docker
1. Create a Droplet on Digital Ocean
2. Install Docker
3. Build and run the container:
   ```bash
   docker build -t ocp-redirect .
   docker run -p 80:3000 ocp-redirect
   ```

## Environment Variables

- `PORT`: Port to run the service on (default: 3000)

## URL Configuration

Update the redirect mappings in `server.js` to match your old URL structure. The service will:
- Log all incoming requests
- Apply 301 permanent redirects
- Preserve query parameters
- Provide a health check endpoint at `/health`