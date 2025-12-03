const db = require("../database");
module.exports = async (req, res, next) => {
  //give user id from x-user-email
  const email = req.headers["x-user-email"];
  const user = await db.Users.findOne({ where: { email } });
  if (!user) {
    const error = new Error();
    error.message = "Invalid user";
    error.status = 403;
    next(error);
  }
  req.body.userId = user.id;
  next();
};
