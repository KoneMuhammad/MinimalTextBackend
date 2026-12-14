import { createServer } from 'node:http';

// socket listening and open new socket for that client,
// the req is on each message 
// so that means the req is reading x amount of bytes, message amount including
/**
 * headers, url, body, and everything from there 
 * on is placing listeners for each new thing added to your buffer address 
 * and what to do on each heres what to do ont he data part,
 * and a. listener when that data ends,
 * this is in the function on the rsp becuase its such a large amount it is a local variale
 * it is counted first then arena done then placed within that arena, 
 * i read from that starting maybe its the function Starting address and i  get that
 * specific local variable, then i call this function, which does a write 
 * to another socket, creating a socket with struct information, connecting 
 * two sockets created
 * non blocking sais other code run after cpu goes back to excecuting my pc code
 * from excecuting the kernel code adn when the r/w operation done go back to this
 * code
 * im calling functions on a function, those functions are asm instructions
 * they are call inside the function and do asm operations, these functions
 * themsleves are callbacks when the data is back so if condition buffer == full
 * the functions themsleves when called, do asm instructions ie get from this l
 * location in the ram bcuaes rsp isjust in ram and since you already got it loadded
 * thats in the cache line maybe considering ts in the rsp its already like an array 
 * so non need to create and store in an array, also maybe dont have dependancy
 * 
 * now i must tests but it seems like what im testing is primarily there thing so i cant
 * beucase im inferring how theirs work, os i have to know how their thing is doign
 * for real 
 * ts dont do var = thing 
 *  so the non blocking syscall sais r/w to kernel buffer 
 *  and other start running below where i declared that statement
 * and when its done the pc goes back after that operation happened
*  makes sense its beucase the pc itself, in the function and the operation after it
* becuase the operation after it ie the : asm instructions are within that
* code block meaning the pc starts there mode switches then when the pc goes back to that 
* block that was the code after the block anyway 
* what makes it go back to that block ie. finish doing what i asked? is it byte count 
* obviously it has to be specified the number ie amount of bytes thats just how
* getting fro data works 
* pc after that getting. x amount goes there
* double thing here 
* theres an implicit if statement within that callback for the set number of bytes 
* that pareses those bytes in a if statment so callback happens when bytes comethro
* then i say if do this otherwise do this operation same pc, same continue with 
* other code below it, 
* same callback, just a if parser
* 
* so lifecycle is. create serve rlisten, then end res,end basically what does that do 
* does it close the socket or 
 */

const server = createServer((req, res) => {
  let userInput = ''
  let groqResponse = ''
  req.on('data', chunk => userInput += chunk)
  req.on('end', async ()=> {
   groqResponse = await sendRequestToGroq(userInput)
   res.end(groqResponse);
  })
});
server.listen(3000, '127.0.0.1');
