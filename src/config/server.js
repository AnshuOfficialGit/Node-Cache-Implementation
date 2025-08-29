const express = require("express");
const server = express();
const apiRoute = require("../routes");
const port = 3000;

server.use("/", apiRoute);
server.listen(port, () => {
  console.log(`Server is running on : ${port} `);
});
