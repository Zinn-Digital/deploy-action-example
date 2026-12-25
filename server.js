// A tiny test app for the Deploy to Zinn Digital GitHub Action.
// It answers every request with the commit it was deployed from, so a workflow run can prove
// that ITS commit is the one live.
const http = require("node:http");
const fs = require("node:fs");

const port = Number(process.env.PORT) || 8080;
let build = "local";
try {
  build = fs.readFileSync(__dirname + "/BUILD", "utf8").trim();
} catch {}

http
  .createServer((req, res) => {
    if (req.url === "/build.json") {
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify({ build }));
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Deployed with the Zinn Digital GitHub Action</title></head>` +
        `<body><h1>Deployed with the Zinn Digital GitHub Action</h1><p>build: <code>${build}</code></p></body></html>`,
    );
  })
  .listen(port, () => console.log(`listening on ${port}`));
