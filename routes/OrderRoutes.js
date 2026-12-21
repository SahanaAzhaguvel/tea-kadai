const express = require("express");

const router = express.Router();

const {createOrder, getMyOrders, updateStatus} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/create", authMiddleware, createOrder);
router.get("/viewMyOrders", authMiddleware, getMyOrders);
router.put("/orderUpdate/:id", authMiddleware, adminMiddleware, updateStatus);

module.exports = router;