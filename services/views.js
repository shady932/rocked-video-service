const db = require("../database");

class ViewsService {
  constructor() {
    this.db = db;
  }
  postView = async ({ userId, videoId, score, completionPercent }) => {
    try {
      const row = await this.db.Views.create({
        userId,
        videoId,
        score,
        completionPercent,
        created_at: "2025-12-03T05:50:00.000Z",
        updated_at: "2025-12-03T05:50:00.000Z",
      });
      const userProfile = await this.db.UserProfiles.findOne({
        where: { id: userId },
      });
      if (userProfile) {
        await this.db.UserProfiles.update(
          { score: (userProfile?.score ?? 0) + score },
          { where: { userId } }
        );
      } else {
      }
      return row;
    } catch (error) {
      console.log("Error in postView: ", error);
    }
  };
}

module.exports = ViewsService;
