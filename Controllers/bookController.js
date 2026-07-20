// 10. Mini Project
// Build a Book Management API with the following endpoints:
//  GET /books 
//  POST /books 
//  PUT /books/:id 
//  DELETE /books/:id 
// Each book should have:
//   ID 
//   Title 
//   Author 
// Store the data in an array (no database required).

let books = [
  { id: 1, title: 'Milto', author: 'Ebisa Bayisa Abetu'},
  { id: 2, title: 'Understanding Your Potential', author: 'Myles Munro'}
];


const getBooks = (req, res) => {
  res.json(books);
};

const createBook = (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    author: req.body.author
  };
  books.push(newBook);
  res.json(newBook);
};

const updateBook = (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;
  res.json(book);
};

const deleteBook = (req, res) => {
  books = books.filter(b => b.id !== Number(req.params.id));
  res.json({ message: 'Book deleted' });
};

module.exports = { getBooks, createBook, updateBook, deleteBook };