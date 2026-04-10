const http=require("http");
const url=require("url");
const server=http.createServer((req,res)=>{
    const q=url.parse(req.url,true).query;
    const a = parseInt(q.a);
    const b = parseInt(q.b);
    const sum = a + b;
    res.writeHead(200,{"Content-Type":"text/html"});
    res.end("Sum: " + sum);
});
server.listen(3000);