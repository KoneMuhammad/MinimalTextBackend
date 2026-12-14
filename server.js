import { createServer } from 'node:http';

const server = createServer((req, res) => {
  let userInput = ''
  req.on('data', chunk => modelResponse += chunk)
  req.on('end', ()=> {
   sendRequestToGroq(userInput)
  })
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World!\n');
});
server.listen(3000, '127.0.0.1');

