const http = require('http');

const server = http.createServer((req,res)=>{
  console.log(req.url, req.method ,req.headers);
  res.setHeader('content-type' , 'text/html');
  res.write('<html>');
  res.write('<hrad><title> complete coding</title></head>');
  res.write('<body><h1>i am harshil </h1></body>');
  res.write('</html>');
  res.end();
});

const PORT = 10001;

server.listen(PORT ,  () =>{

   console.log(`server running on address http://localhost:${PORT}`);
});


