const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// New OCP website URL
const NEW_SITE_URL = 'https://myocp.co';

// Redirect mappings - map old paths to new paths
// Most paths will redirect 1:1, but you can customize specific mappings here
const redirectMappings = {
  '/': '/',
  '/book': '/book',
  '/about': '/about',
  '/events': '/events',
  '/contact': '/contact',
  '/join': '/join',
  '/resources': '/resources',
  '/news': '/news',
  '/gallery': '/gallery',
  '/sponsors': '/sponsors',
  '/team': '/team'
  // Add more specific URL mappings as needed
};

// Middleware to log all requests with domain info
app.use((req, res, next) => {
  const host = req.get('Host') || 'unknown';
  console.log(`${new Date().toISOString()} - ${host} - ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Main redirect handler
app.get('*', (req, res) => {
  const oldPath = req.path;
  const queryString = req.url.includes('?') ? req.url.split('?')[1] : '';

  // Check if we have a specific mapping for this path
  const newPath = redirectMappings[oldPath] || oldPath;

  // Construct the new URL
  let redirectUrl = NEW_SITE_URL + newPath;
  if (queryString) {
    redirectUrl += '?' + queryString;
  }

  console.log(`Redirecting ${req.url} to ${redirectUrl}`);

  // Send 301 permanent redirect
  res.redirect(301, redirectUrl);
});

app.listen(PORT, () => {
  console.log(`OCP Redirect service running on port ${PORT}`);
  console.log(`Redirecting to: ${NEW_SITE_URL}`);
});