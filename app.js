const app = require("./server");

app.get("/heartbeat", (req, res) => {
  res.json({ status: "ok" });
});

// TODO: implement the base route for the APIs
app.use("/rocked/v1", () => {});
