const Food = require("../models/Food");

// CREATE FOOD
exports.addFood = async (req, res) => {
  try {

    const { name, description, price, category, image } = req.body;

    const food = await Food.create({
      name,
      description,
      price,
      category,
      image
    });

    res.status(201).json(food);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL FOODS
exports.getFoods = async (req, res) => {
  try {

    const foods = await Food.find();

    res.status(200).json(foods);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET SINGLE FOOD
exports.getSingleFood = async (req, res) => {
  try {

    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ message: "Food not found" });
    }

    res.status(200).json(food);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// UPDATE FOOD
exports.updateFood = async (req, res) => {
  try {

    const updatedFood = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedFood);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE FOOD
exports.deleteFood = async (req, res) => {
  try {

    await Food.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Food deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};