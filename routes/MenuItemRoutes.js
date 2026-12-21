const express = require("express");

const router = express.Router();
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

const {addMenuItem, getMenuItem, findMenuItem, updateMenuItem, removeMenuItem} = require("../controllers/menuController");

router.get("/", getMenuItem);
router.get("/menu/:id", findMenuItem);

router.post("/", authMiddleware, adminMiddleware, addMenuItem);
router.put("/:id", authMiddleware, adminMiddleware, updateMenuItem);
router.delete("/:id", authMiddleware, adminMiddleware, removeMenuItem);

module.exports = router;