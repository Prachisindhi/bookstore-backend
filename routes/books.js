const express = require('express');
const router = express.Router();
const fs = require('fs');

// GET all books
router.get('/', (req, res) => {
    const data = fs.readFileSync('./data/books.json');
    const books = JSON.parse(data);
    res.json(books);
});


// GET book by ID (shows book details page)
router.get('/:id', (req, res) => {
    const data = fs.readFileSync('./data/books.json');
    const books = JSON.parse(data);

    const book = books.find(b => b.id == req.params.id);

    if (!book) {
        return res.status(404).send("<h2>Book not found</h2>");
    }

    res.send(`
        <html>
        <head>
            <title>${book.title}</title>
        </head>
        <body style="font-family: Arial; text-align:center; margin-top:50px;">
            <h1>${book.title}</h1>
            <h3>Author: ${book.author}</h3>
            <p><b>Book ID:</b> ${book.id}</p>

            <br>
            <a href="/" style="text-decoration:none; font-size:18px;">⬅ Back to Bookstore</a>
        </body>
        </html>
    `);
});


// ADD new book
router.post('/', (req, res) => {
    const data = fs.readFileSync('./data/books.json');
    let books = JSON.parse(data);

    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author
    };

    books.push(newBook);

    fs.writeFileSync('./data/books.json', JSON.stringify(books, null, 2));

    res.status(201).json(newBook);
});


// UPDATE book
router.put('/:id', (req, res) => {
    const data = fs.readFileSync('./data/books.json');
    let books = JSON.parse(data);

    const bookIndex = books.findIndex(b => b.id == req.params.id);

    if (bookIndex === -1) {
        return res.status(404).send("Book not found");
    }

    books[bookIndex] = {
        ...books[bookIndex],
        title: req.body.title,
        author: req.body.author
    };

    fs.writeFileSync('./data/books.json', JSON.stringify(books, null, 2));

    res.json(books[bookIndex]);
});


// DELETE book
router.delete('/:id', (req, res) => {
    const data = fs.readFileSync('./data/books.json');
    let books = JSON.parse(data);

    const newBooks = books.filter(b => b.id != req.params.id);

    fs.writeFileSync('./data/books.json', JSON.stringify(newBooks, null, 2));

    res.send("Book deleted successfully");
});

module.exports = router;