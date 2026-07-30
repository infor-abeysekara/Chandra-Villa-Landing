const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')
const { execSync } = require('child_process')

try {
  // Fix permissions on Linux servers like cPanel automatically
  execSync('chmod -R 755 .next')
} catch (e) {
  console.log('Could not run chmod on .next, skipping...')
}

const dev = false // Force production mode to prevent cPanel OOM crashes
// In cPanel (Passenger), process.env.PORT is automatically provided.
const port = process.env.PORT || 3000

// Initialize the Next.js application
const app = next({ dev })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer((req, res) => {
    // Parse the URL to get the path
    const parsedUrl = parse(req.url, true)
    
    // Let Next.js handle the request
    handle(req, res, parsedUrl).catch((err) => {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('Internal server error')
    })
  }).listen(port, (err) => {
    if (err) throw err
    console.log(`> Ready on port ${port}`)
  })
})
