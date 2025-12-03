const VideosService = require("../services/videos");

class VideosController {
  constructor() {
    this.videosService = new VideosService();
  }

  getDetails = async (req, res, next) => {
    try {
      const { videoId } = req.query;
      const response = await this.videosService.getDetails({
        id: videoId,
      });
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = VideosController;
