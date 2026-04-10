const hhtp=require("http");
const fs=require("fs");
const server=hhtp.createServer((req,res)=>{
    fs.appendFile("test.txt","\nNew Line Added",(err)=>{
        if(err) throw err;
        console.log("Data Appended");
    });
});
server.listen(4030);