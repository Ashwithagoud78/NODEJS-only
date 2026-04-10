const http=require("http");
const server=http.createServer((req,res)=>{
    const data=[
        {id:1,name:"Ram"},
        {id:2,name:"Sita"}
    ];
    res.writeHead(200,{"Content-Type":"application/json"});
    res.end(JSON.stringify(data));
});
server.listen(5000);