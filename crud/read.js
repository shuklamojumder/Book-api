
// crud/read.js -- READ operation

const Book = require("../models/Book");

// Find the 3 most expensive books below 500
async function readTopBooks() {
  const books = await Book.find({
    price: { $lt: 500 }
  })
    .sort({ price: -1 })
    .limit(3)
    .select("title price");

  return books;
}

module.exports = {
  readTopBooks
};
