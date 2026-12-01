const http = require("node:http");

const version = 7;

http
  .createServer((req, res) => {
    res.writeHead(500, { "content-type": "text/html; charset=utf-8" });
    res.end(`<h1>Bifrost crash test</h1><p>Version ${version} fails on purpose</p>`);
  })
  .listen(process.env.PORT ?? 8080);
