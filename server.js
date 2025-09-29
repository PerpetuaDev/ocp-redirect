const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// New OCP website URL
const NEW_SITE_URL = 'https://your-new-ocp-website.com'; // Update this with your actual new site URL

// Redirect mappings - map old paths to new paths
const redirectMappings = {
  '/': '/',
  '/about': '/about',
  '/events': '/events',
  '/contact': '/contact',
  '/join': '/join',
  '/resources': '/resources'
  // Add more specific URL mappings as needed
};

// Middleware to log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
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