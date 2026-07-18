const express = require("express");
const router = express.Router();

const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// POST /api/books/add
router.post("/add", addBook);

// GET /api/books
router.get("/", getAllBooks);

// GET /api/books/:id
router.get("/:id", getBookById);

// PUT /api/books/update/:id
router.put("/update/:id", updateBook);

// DELETE /api/books/delete/:id
router.delete("/delete/:id", deleteBook);

module.exports = router;