const http = require('http');
const portArg = process.argv[2]; // ex: node serveurArg.js 5000
const PORT = portArg ? Number(portArg) : 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end(`Serveur sur le port ${PORT}`);
});

server.listen(PORT, () => console.log(`Serveur en écoute sur http://localhost:${PORT}`));
