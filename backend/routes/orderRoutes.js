const express = require("express");
const router = express.Router();

const {
createOrder,
getMyOrders,
getAllOrders,
updateOrderStatus,
rateOrder
} = require("../controllers/orderController");

const {protect,admin} = require("../middleware/authMiddleware");

// 🛒 User Routes
router.post("/",protect,createOrder);
router.get("/myorders",protect,getMyOrders);

// ⭐ Rate Order
router.put("/rate/:id",protect,rateOrder);

// 👑 Admin Routes
router.get("/",protect,admin,getAllOrders);
router.put("/:id",protect,admin,updateOrderStatus);

module.exports = router;