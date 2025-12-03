const db = require("../database");
const { Op } = require("sequelize");

class UsersService {
  constructor() {
    this.db = db;
  }

  getLeaderboard = async ({ cursor = null, limit = 10 }) => {
    try {
      let rows;
      if (cursor) {
        await this.db.UserProfiles.findAll({
          where: { score: { [Op.lt]: cursor } },
          limit: limit + 1,
          order: [["score", "desc"]],
        });
      } else {
        rows = await this.db.UserProfiles.findAll({
          limit: limit + 1,
          order: [["score", "desc"]],
        });
      }
      return {
        rows: rows ?? [],
        nextCursor: rows.length > limit ? rows[rows.length - 1].score : null,
      };
    } catch (error) {
      console.log("Error in getDetails: ", error);
      throw error;
    }
  };
}

module.exports = UsersService;
