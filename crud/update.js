
// crud/update.js -- UPDATE operation

const Book = require("../models/Book");

// Add 5 to the copies of a book
async function updateBook(isbn) {
  const updatedBook = await Book.findOneAndUpdate(
    { isbn: isbn },
    { $inc: { copies: 5 } },
    { new: true, runValidators: true }
  );

  return updatedBook;
}

module.exports = {
  updateBook
};
