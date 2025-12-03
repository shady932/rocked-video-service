const { Router } = require("express");
const UsersController = require("../controllers/users");
const usersController = new UsersController();
const router = Router();

router.get("/", usersController.getLeaderboard);

module.exports = router;
