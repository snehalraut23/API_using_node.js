const User = require("../models/User");
const Product = require("../models/Products");

// Add to Cart
const addCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "userId and productId are required" });
    }

    const user = await User.findById(userId).populate("cart.product");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const item = user.cart.find(
      (i) => i.product._id.toString() === productId
    );

    if (item) {
      item.quantity += quantity || 1;
    } else {
      user.cart.push({
        product: productId,
        quantity: quantity || 1,
      });
    }

    await user.save();

    res.status(201).json(user.cart);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove From Cart
// Remove From Cart
const removeCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        message: "userId and productId are required",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.cart = user.cart.filter(
      (item) => item.product.toString() !== productId.toString()
    );

    await user.save();

    return res.status(200).json({
      message: "Product removed from cart",
      cart: user.cart,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// View Cart
const viewCart = async (req, res) => {
  try {
    const { userId } = req.query;

    const user = await User.findById(userId).populate("cart.product");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user.cart);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addCart,
  removeCart,
  viewCart,
};