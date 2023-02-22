// Import the http module
const http = require('http');

// Define a port to listen on
const port = 8081;

// Create a server object
const server = http.createServer((req, res) => {
  // Handle GET requests
  if (req.method === 'GET') {
    // Send a JSON response
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Hello from Node.js API!' }));
  } else {
    // Handle other request methods
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method not allowed');
  }
});

// Start the server
server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});