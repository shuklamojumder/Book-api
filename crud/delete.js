
// crud/delete.js -- DELETE operation

const Book = require("../models/Book");

// Delete all books with zero copies
async function deleteBooks() {
  const result = await Book.deleteMany({
    copies: 0
  });

  return {
    deletedCount: result.deletedCount
  };
}

module.exports = {
  deleteBooks
};
