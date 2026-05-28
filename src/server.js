const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ service: "ecommerce-ops-dashboard", status: "ok" }));
});

server.listen(3004);
