const express = require("express");
const registerRoutes = require("./routers");
const bodyParser = require("body-parser");

const app = express();

const PORT = 8017;

const startApp = async () => {
  const db = require("./database");

  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ limit: "1mb" }));

  registerRoutes(app);
  app.listen(PORT, (err) => {
    if (!err) {
      console.log("Starting Server");
    } else {
      console.log(err);
    }
  });
};

startApp()
  .then(() => {
    console.log(`Server listening at http://localhost:${PORT}`);
  })
  .catch((err) => {
    console.log("Server Start Error");
    console.log(err);
  });

module.exports = app;
