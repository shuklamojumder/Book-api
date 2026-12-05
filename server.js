
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const Book = require("./models/Book");

// CRUD files
const create = require("./crud/create");
const read = require("./crud/read");
const update = require("./crud/update");
const remove = require("./crud/delete");

const app = express();

app.use(express.json());

connectDB();

// Helper function
function demo(handler) {
  return async (req, res) => {
    try {
      const result = await handler(req);

      res.status(200).json({
        ok: true,
        result: result
      });

    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err.message
      });
    }
  };
}

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Library CRUD demo is running"
  });
});

// CREATE
app.get("/demo/create", demo(() => create.createBook()));

// READ
app.get("/demo/read/top", demo(() => read.readTopBooks()));

// UPDATE
app.get(
  "/demo/update/:isbn",
  demo((req) => update.updateBook(req.params.isbn))
);

// DELETE
app.get(
  "/demo/delete/zero-copies",
  demo(() => remove.deleteBooks())
);

// SEARCH
app.get("/demo/search/:isbn", async (req, res) => {
  try {
    const book = await Book.findOne({
      isbn: req.params.isbn
    });

    if (!book) {
      return res.status(404).json({
        message: "Book not found with this ISBN"
      });
    }

    res.status(200).json(book);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// 404 route
app.use((req, res) => {
  res.status(404).json({
    error: `Route ${req.originalUrl} not found`
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
