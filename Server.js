const http=require("http");
const server=http.createServer((req,res)=>{
    res.write("Hello from node server!");
    res.write("Welcome to node js");
    res.end();
});
server.listen(2000,()=>{
    console.log("Server running https://localhost:2000");
});