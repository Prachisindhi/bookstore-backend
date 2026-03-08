const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const bookRoutes = require('./routes/books');
const fs=require('fs');
app.use(logger);
app.use(express.json());
app.use(express.static('public'));

app.use('/books', bookRoutes);

app.get('/', (req, res) => {
    res.send("Welcome to Bookstore Management");
});

// ✅ Make sure this is exactly like this
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
const errorHandler = require('./middleware/errorHandler');
app.get('/home', (req, res) => {

    const stream = fs.createReadStream('./public/index.html');

    stream.pipe(res);

});
app.use(errorHandler);