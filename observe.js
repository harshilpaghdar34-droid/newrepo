 const fs = require('fs');

// console.log("1.start of script");

// //synchronous (blocking) operation
// console.log("2.reading file synchronously");
// const datasync = fs.readFileSync('user.txt','utf8');
// console.log('3.synchronous read complete');

// //asynchronous (non-blocking) operation
// console.log("4.Reading file Asynchronously");
// fs.readFile('user .txt','utf8',(err,dataAsync) => {
//   if (err) throw err;
//   console.log('6.Asynchronous read complete');
// });

// console.log('5.end of script');



//event loop
console.log('1.start of script');

//microtask queue (promise)
Promise.resolve().then(() => console.log('2.microtask 1'));

//timer queue
setTimeout(() => console.log('3.Timer 1') , 0);

//I/O queue
fs.readFile('user.txt' , () => console.log('4.I/O oparetion'));

//check queue
setImmediate(() => console.log('5.Immedite 1'));

//close queue
process.on('exit',(code) =>{
  console.log('6.exit event');
});

console.log('7.end of script');