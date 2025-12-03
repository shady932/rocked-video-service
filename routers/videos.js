const { Router } = require("express");
const VideosController = require("../controllers/videos");
const videosController = new VideosController();
const router = Router();

router.get("/", videosController.getDetails);

module.exports = router;
