const { Router } = require("express");
const ViewsController = require("../controllers/views");
const viewsController = new ViewsController();
const router = Router();

router.post("/", viewsController.postView);

module.exports = router;
