const express = require("express");
const router = express.Router();

const {
  addFood,
  getFoods,
  getSingleFood,
  updateFood,
  deleteFood
} = require("../controllers/foodController");

const { protect, admin } = require("../middleware/authMiddleware");

router.get("/", getFoods);
router.get("/:id", getSingleFood);

router.post("/", protect, admin, addFood);
router.put("/:id", protect, admin, updateFood);
router.delete("/:id", protect, admin, deleteFood);

module.exports = router;