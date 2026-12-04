const http = require("node:http");

// /burn spends a fixed slice of CPU per request, for the autoscale run.
function burn(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end);
}

http
  .createServer((req, res) => {
    const path = req.url.split("?")[0];
    if (path === "/burn") burn(20);
    const body = { "/": "tebib-proof-node", "/healthz": "ok", "/burn": "burned" }[path];
    res.writeHead(body ? 200 : 404, { "content-type": "text/plain" });
    res.end(body ?? "not found");
  })
  .listen(Number(process.env.PORT || 8080), "0.0.0.0");
