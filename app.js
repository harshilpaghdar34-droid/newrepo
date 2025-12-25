const http = require('http');
const requesthandlerv = require('./user');

const server = http.createServer(requesthandlerv);

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});