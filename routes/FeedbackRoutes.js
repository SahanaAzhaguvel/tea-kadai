const express = require("express");
const router = express.Router();
const {createFeedback, getFeedback} = require("../controllers/feedbackController");

const authMiddleware  = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/submit", createFeedback);

router.get("/recieve", authMiddleware, adminMiddleware, getFeedback);

module.exports = router;