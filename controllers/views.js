const ViewsService = require("../services/views");

class ViewsController {
  constructor() {
    this.viewsService = new ViewsService();
  }

  postView = async (req, res, next) => {
    try {
      const { userId, videoId, score, completionPercent } = req.body;
      const response = await this.viewsService.postView({
        userId,
        videoId,
        score,
        completionPercent,
      });
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = ViewsController;
