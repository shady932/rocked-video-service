const viewsRouter = require("./views");
const videosRouter = require("./videos");
const usersRouter = require("./users");
const authMiddleware = require("../middlewares/authentication");

module.exports = (app) => {
  app.use("/v1/views", viewsRouter);
  app.use("/v1/videos", videosRouter);
  app.use("/v1/users", usersRouter);
};
