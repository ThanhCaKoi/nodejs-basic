const http = require('http');

const server = http.createServer((req,res)=>{
    console.log('run .....');   
    res.setHeader('Content-Type','text/html');
    res.write('<h3>Hello</h3>');
        res.write('<h3>Hello</h3>');
res.end();
})

server.listen(3000, 'localhost',()=>{
    console.log('Node JS');
    
})