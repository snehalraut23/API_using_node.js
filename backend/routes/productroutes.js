const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// Add Product
router.post("/addproducts", addProduct);

// Get All Products
router.get("/getproducts", getProducts);

// Update Product
router.put("/updateproducts/:id", updateProduct);

// Delete Product
router.delete("/deleteproducts/:id", deleteProduct);

module.exports = router;