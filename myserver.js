const http=require("http");
const myserver=http.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"text/html"});
    res.write("<h1>Welcome to Node JS</h1>");
    res.write("<p>This is Node.js HTML response</p>");
    res.end();
});
myserver.listen(1000,()=>{
    console.log("Server running http://localhost:1000");
});