const Book = require("../models/Book");

async function createBook() {

  const books = [
     {
      title: "Java Programming",
      isbn: "97810002",
      price: 350,
      copies: 5,
      genres: ["Programming", "Technology"],
      available: true
    },
    {
      title: "Web Engineering",
      isbn: "97810003",
      price: 400,
      copies: 0,
      genres: ["Education", "Web"],
      available: true
    }
  ];

  const savedBooks = await Book.insertMany(books);

  return savedBooks;
}

module.exports = {
  createBook
};
