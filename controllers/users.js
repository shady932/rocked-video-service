const UsersService = require("../services/users");

class UsersController {
  constructor() {
    this.usersService = new UsersService();
  }

  getLeaderboard = async (req, res, next) => {
    try {
      const { cursor, department, gender } = req.query;
      const response = await this.usersService.getLeaderboard({
        cursor,
        filter: { department, gender },
      });
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = UsersController;
