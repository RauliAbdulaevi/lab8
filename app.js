const http = require("node:http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");

  switch (req.url) {
    case "/":
      res.writeHead(200, "OK");
      res.end("Home Page");
      break;

    case "/about":
      res.writeHead(200, "OK");
      res.end("About Page");
      break;

    default:
      res.writeHead(404, "Page Not Found");
      res.end("Page Not Found Error 404");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000!");
});

