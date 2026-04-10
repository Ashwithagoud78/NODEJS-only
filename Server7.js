const http = require("http");
const url = require("url");
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  res.writeHead(200, { "Content-Type": "text/html" });
  res.write("Path: " + parsedUrl.pathname+"\n");
  res.write("Name: " + parsedUrl.query.name);
  res.end();
});
server.listen(5000);
