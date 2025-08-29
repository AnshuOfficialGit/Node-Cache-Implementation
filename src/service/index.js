const fs = require("fs");
const path = require("path");
const NodeCache = require("node-cache");

const cache = new NodeCache({ stdTTL: 3600 });
const loadDataStream = (callback) => {
  const filePath = path.join(__dirname, "data.json");
  console.log(filePath);
  let data = "";

  const stream = fs.createReadStream(filePath, { encoding: "utf-8" });

  stream.on("data", (chunk) => {
    data += chunk;
  });

  stream.on("end", () => {
    try {
      const json = JSON.parse(data);
      callback(null, json);
    } catch (err) {
      callback(err, null);
    }
  });

  stream.on("error", (err) => {
    callback(err, null);
  });
};

module.exports.getCacheData = (req, res) => {
  let todos = cache.get("todos");

  if (!todos) {
    console.log("Cache miss → Reading with stream...");

    loadDataStream((err, data) => {
      if (err) {
        return res.status(500).json({ error: "Error reading file" });
      }
      cache.set("todos", data);
      res.json({
        status:200,
        data:data
      });
    });
  } else {
    console.log("Cache hit Returning cached data");
    res.json(todos);
  }
};
