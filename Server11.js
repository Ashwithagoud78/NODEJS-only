const http=require("http");
const server=http.createServer((req,res)=>{
    if(req.url==="/login"){
        res.write("Login Page");
    }
    else{
        res.write("Home Page");
    }
});
server.listen(5000);