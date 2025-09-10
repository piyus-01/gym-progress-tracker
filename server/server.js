let http = require('http');

let server = http.createServer((req,res)=>{

    res.write(" this is an application for tracking your gym progress ");
    res.end();
}).listen(8000);

console.log("server is listening on port 8000");