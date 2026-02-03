const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Au revoir depuis compose !');
});

server.listen(port, () => {
  console.log(`Serveur en écoute sur le port ${port}`);
});
