const Book = require("../models/Book");

// =======================
// Add Book
// =======================
const addBook = async (req, res) => {
  try {
    const { title, author, genre, totalCopies } = req.body;

    // Validation
    if (!title || !author || !totalCopies) {
      return res.status(400).json({
        success: false,
        message: "Title, author and totalCopies are required",
      });
    }

    // Check if book already exists
    const existingBook = await Book.findOne({ title, author });

    if (existingBook) {
      return res.status(400).json({
        success: false,
        message: "Book already exists",
      });
    }

    // Create Book
    const book = await Book.create({
      title,
      author,
      genre,
      totalCopies,
      availableCopies: totalCopies,
    });

    res.status(201).json({
      success: true,
      message: "Book added successfully",
      book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get All Books
// =======================
const getAllBooks = async (req, res) => {
  try {
    const { search, genre } = req.query;

    let filter = {};

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (genre) {
      filter.genre = genre;
    }

    const books = await Book.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get Book By ID
// =======================
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Update Book
// =======================
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, genre, totalCopies } = req.body;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    let updatedFields = {};

    if (title) updatedFields.title = title;
    if (author) updatedFields.author = author;
    if (genre) updatedFields.genre = genre;

    if (totalCopies !== undefined) {
      const borrowed = book.totalCopies - book.availableCopies;

      if (totalCopies < borrowed) {
        return res.status(400).json({
          success: false,
          message: "Total copies cannot be less than borrowed copies",
        });
      }

      updatedFields.totalCopies = totalCopies;
      updatedFields.availableCopies = totalCopies - borrowed;
    }

    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { $set: updatedFields },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      book: updatedBook,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Delete Book
// =======================
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    if (book.availableCopies !== book.totalCopies) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete. Some copies are currently borrowed.",
      });
    }

    await Book.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
};