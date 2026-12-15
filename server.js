import { createServer } from 'node:http';
const crypto = require('crypto');

const uniqueIDMap = new Map();
const routeEm = "RoutEm"
const headerUserIdentofier = "UniqueUID"

const server = createServer((req, res) => {
    let userInput = ''
  req.on('data', chunk => userInput += chunk)
  let groqResponse = ''
  const id = req.headers[headerUserIdentofier]
  if(uniqueIDMap.has(id)){ 
    let count = uniqueIDMap.get(id)
    switch(count){
      case 1: 
      count++
      uniqueIDMap.set(id, count)
      req.on('end', async ()=> {
   groqResponse = await sendRequestToGroq(userInput)
   res.end(groqResponse)})
   break
      case 2:
      count++
      uniqueIDMap.set(id, count)
         req.on('end', async ()=> {
   groqResponse = await sendRequestToGroq(userInput)
   res.end(groqResponse)})
   break
      case 3:
  res.end(routeEm)
  break
    }
    }else{
      const id = crypto.randomUUID()
      uniqueIDMap.set(id, 1);
      req.on('end', async ()=> {
      groqResponse = await sendRequestToGroq(userInput)
      res.end(JSON.stringify({ id: id, reply: groqResponse }))})
  }

});
server.listen(3000, '127.0.0.1');
