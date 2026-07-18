const BorrowRecord = require("../models/BorrowRecord");
const User = require("../models/User");
const Book = require("../models/Book");

const BORROW_LIMIT = 3;

// =======================
// Borrow Book
// =======================
const borrowBook = async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    // Validate input
    if (!userId || !bookId) {
      return res.status(400).json({
        success: false,
        message: "User ID and Book ID are required",
      });
    }

    // Check user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check book
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check availability
    if (book.availableCopies <= 0) {
      return res.status(400).json({
        success: false,
        message: "Book is not available",
      });
    }

    // Check borrow limit
    const activeBorrows = await BorrowRecord.countDocuments({
      user: userId,
      status: "borrowed",
    });

    if (activeBorrows >= BORROW_LIMIT) {
      return res.status(400).json({
        success: false,
        message: `Borrow limit of ${BORROW_LIMIT} books reached`,
      });
    }

    // Check duplicate borrow
    const existingBorrow = await BorrowRecord.findOne({
      user: userId,
      book: bookId,
      status: "borrowed",
    });

    if (existingBorrow) {
      return res.status(400).json({
        success: false,
        message: "User has already borrowed this book",
      });
    }

    // Update available copies
    book.availableCopies -= 1;
    await book.save();

    // Create borrow record
    const record = await BorrowRecord.create({
      user: userId,
      book: bookId,
    });

    res.status(201).json({
      success: true,
      message: "Book borrowed successfully",
      record,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Return Book
// =======================
const returnBook = async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    if (!userId || !bookId) {
      return res.status(400).json({
        success: false,
        message: "User ID and Book ID are required",
      });
    }

    // Find active borrow record
    const record = await BorrowRecord.findOne({
      user: userId,
      book: bookId,
      status: "borrowed",
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Borrow record not found",
      });
    }

    // Update borrow record
    record.status = "returned";
    record.returnedAt = new Date();
    await record.save();

    // Increase available copies
    const book = await Book.findById(bookId);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    res.status(200).json({
      success: true,
      message: "Book returned successfully",
      record,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get User Borrow History
// =======================
const getUserBorrows = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const records = await BorrowRecord.find({ user: userId })
      .populate("book")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get All Borrow Records
// =======================
const getAllBorrows = async (req, res) => {
  try {
    const records = await BorrowRecord.find()
      .populate("user", "username email")
      .populate("book", "title author")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  borrowBook,
  returnBook,
  getUserBorrows,
  getAllBorrows,
};