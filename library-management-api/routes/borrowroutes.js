const express = require("express");
const router = express.Router();

const {
  borrowBook,
  returnBook,
  getUserBorrows,
  getAllBorrows,
} = require("../controllers/borrowController");

// POST /api/borrow/borrow
router.post("/borrow", borrowBook);

// POST /api/borrow/return
router.post("/return", returnBook);

// GET /api/borrow/user?userId=USER_ID
router.get("/user", getUserBorrows);

// GET /api/borrow/all
router.get("/all", getAllBorrows);

module.exports = router;