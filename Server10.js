const http=require("http");
const server=http.createServer((req,res)=>{
    console.log("Method:",req.method);
    console.log("URL:",req.url);
    res.end("Check console");
});
server.listen(7000);