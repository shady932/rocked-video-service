const db = require("../database");

class VideosService {
  constructor() {
    this.db = db;
  }

  getDetails = async ({ id }) => {
    try {
      const row = await this.db.Videos.findOne({ where: { id } });
      return {
        id: row?.id,
        title: row?.title,
        description: row?.description,
        url: row?.url,
      };
    } catch (error) {
      console.log("Error in getDetails: ", error);
      throw error;
    }
  };
}

module.exports = VideosService;
