/*const http = require('http'); 
const PORT = 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'}); // en-tête HTTP
  res.end('Bonjour');  });

server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});*/



/*const http = require('http');
const fs = require('fs');
const PORT = 8080;

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, {'Content-Type': 'text/plain'});
      res.end('Erreur serveur : fichier introuvable');
      return;
    }
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(data);
  });
});

server.listen(PORT, () => console.log(`Serveur en écoute sur http://localhost:${PORT}`));
*/

const http = require('http');
const fs = require('fs');
const PORT = 8080;

const server = http.createServer((req, res) => {
  fs.readFile('message.html', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, {'Content-Type': 'text/plain'});
      res.end('Erreur serveur');
      return;
    }
    res.writeHead(200, {'Content-Type': 'text/html'}); // attention ici : text/html
    res.end(data);
  });
});

server.listen(PORT, () => console.log(`Serveur en écoute sur http://localhost:${PORT}`));

