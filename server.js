const http = require("node:http");

const version = 3;

throw new Error(`Version ${version} crashes on start`);

http
  .createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(`<h1>Bifrost crash test</h1><p>Version ${version}</p>`);
  })
  .listen(process.env.PORT ?? 8080);
