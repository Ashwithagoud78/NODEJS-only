const http = require("http");
const fs=require("fs");
const server=http.createServer((req,res)=>{
    fs.unlink("test.txt",(err)=>{
        if(err) throw err;
        console.log("File deleted");
    });
});
server.listen(3040);