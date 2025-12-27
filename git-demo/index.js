const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }
  res.writeHead(200);
  res.end(JSON.stringify({ message: 'Hello from simple Node.js app' }));
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
