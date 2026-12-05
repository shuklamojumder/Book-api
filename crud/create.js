const Book = require("../models/Book");

// CREATE operation
async function createBook() {

  const newBooks = [
    {
      title: "Python Programming",
      isbn: "97810004",
      price: 550,
      copies: 0,
      genres: ["Programming", "Technology"],
      available: true
    },
    {
      title: "Software Engineering",
      isbn: "97810005",
      price: 600,
      copies: 6,
      genres: ["Education", "Technology"],
      available: true
    },
    {
      title: "Data Structures",
      isbn: "97810006",
      price: 400,
      copies: 2,
      genres: ["Computer Science", "Education"],
      available: true
    }
  ];

  const savedBooks = await Book.insertMany(newBooks);

  return savedBooks;
}

module.exports = {
  createBook
};
