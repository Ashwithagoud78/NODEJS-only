const http=require("http");
const fs=require("fs");
const server=http.createServer((req,res)=>{
    fs.writeFile("test.txt","Hello Node.js",(err)=>{
        if(err) throw err;
        console.log("File created");
    });
});
server.listen(4020);