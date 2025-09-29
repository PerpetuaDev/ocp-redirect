# Digital Ocean Deployment Guide

## Overview
This service redirects old OCP domains (myocp.com.au, myocp.co.nz) to the new domain (myocp.co).

## Domain Setup Required

### 1. Point Old Domains to Digital Ocean
You'll need to update DNS for your old domains:
- **myocp.com.au** → Point A record to your Digital Ocean droplet/app IP
- **myocp.co.nz** → Point A record to your Digital Ocean droplet/app IP

### 2. Digital Ocean App Platform Deployment (Recommended)

1. **Create App on Digital Ocean**
   - Go to Digital Ocean App Platform
   - Create new app from Git repository
   - Connect this repository

2. **Configure Domains**
   - In App settings, add custom domains:
     - myocp.com.au
     - myocp.co.nz
   - Digital Ocean will provide SSL certificates automatically

3. **Environment Variables** (Optional)
   - Set `PORT` if needed (defaults to 3000)

### 3. Alternative: Droplet Deployment

1. **Create Ubuntu Droplet**
2. **Install Docker**
3. **Deploy the app**:
   ```bash
   git clone [your-repo-url]
   cd ocp-redirect
   docker build -t ocp-redirect .
   docker run -d -p 80:3000 --name ocp-redirect ocp-redirect
   ```

## Testing

Once deployed, test these URLs:
- http://myocp.com.au/book → should redirect to https://myocp.co/book
- http://myocp.co.nz/about → should redirect to https://myocp.co/about
- http://myocp.com.au/ → should redirect to https://myocp.co/

## Monitoring

Check logs to see redirect activity:
- App Platform: View logs in the dashboard
- Droplet: `docker logs ocp-redirect`