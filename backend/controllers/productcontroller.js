const Product = require("../models/Products");

// Add Product
const addProduct = async (req, res) => {
  try {
    const { name, brand, description, price, stockQuantity } = req.body;

    const productExists = await Product.findOne({ name });

    if (productExists) {
      return res.status(400).json({ message: "Product already exists" });
    }

    const product = await Product.create({
      name,
      brand,
      description,
      price,
      stockQuantity,
    });

    res.status(201).json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Product
const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const updatedFields = {};

    if (req.body.name) updatedFields.name = req.body.name;
    if (req.body.brand) updatedFields.brand = req.body.brand;
    if (req.body.description) updatedFields.description = req.body.description;
    if (req.body.price) updatedFields.price = req.body.price;
    if (req.body.stockQuantity)
      updatedFields.stockQuantity = req.body.stockQuantity;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updatedFields },
      { new: true }
    );

    res.status(200).json(updatedProduct);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(400).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};