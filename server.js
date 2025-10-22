const express = require("express");
const cors = require("cors");
const os = require("os");
const http = require("http");
const productRoutes = require("./routes/products");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const server = http.createServer((req, res) => {
  console.log(`Request: ${req.method} ${req.url}`);
  app(req, res);
});

app.get("/", (req, res) => {
  res.send("Welcome to the E-commerce API! Use /products for operations.");
});

app.use("/products", productRoutes);

console.log("=== System Info ===");
console.log(`Platform: ${os.platform()}`);
console.log(`CPU Cores: ${os.cpus().length}`);
console.log(`Hostname: ${os.hostname()}`);
console.log("===================");

server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
