const http = require("node:http");

const version = 5;

http
  .createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(`<h1>Bifrost crash test</h1><p>Version ${version}</p>`);
  })
  .listen(3000);
