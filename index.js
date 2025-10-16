const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;
app.use(bodyParser.json());
let books = [
    { id: 1, title: "Harry potter", author: "Amrutha" },
    { id: 2, title: "the book of struggles", author: "Hamsika" },
];

let users = [
    { id: 1, name: "Anu", subscription: true, history: [1] },
    { id: 2, name: "Bob", subscription: true, history: [] },
];
app.get('/books', (req, res) => {
    res.json(books);
});
app.post('/users', (req, res) => {
    const { name } = req.body;
    const newUser = { id: users.length + 1, name, subscription: true, history: [] };
    users.push(newUser);
    res.json(newUser);
});

app.put('/users/:userId', (req, res) => {
    const userId = parseInt(req.params.userId);
    const user = users.find(u => u.id === userId);
    if (user) {
        user.subscription = req.body.subscription ?? user.subscription;
        res.json(user);
    } else {
        res.status(404).json({ message: "User not found" });
    }
});

app.delete('/users/:userId', (req, res) => {
    const userId = parseInt(req.params.userId);
    users = users.filter(u => u.id !== userId);
    res.json({ message: "User deleted" });
});
app.post('/borrow', (req, res) => {
    const { userId, bookId } = req.body;
    const user = users.find(u => u.id === userId);
    const book = books.find(b => b.id === bookId);
    if (user && book) {
        user.history.push(bookId);
        res.json({ message: `Book borrowed: ${book.title}` });
    } else {
        res.status(404).json({ message: "User or Book not found" });
    }
});

app.post('/return', (req, res) => {
    const { userId, bookId } = req.body;
    const user = users.find(u => u.id === userId);
    if (user) {
        user.history = user.history.filter(id => id !== bookId);
        res.json({ message: `Book returned: ${bookId}` });
    } else {
        res.status(404).json({ message: "User not found" });
    }
});

app.get('/books/:bookId', (req, res) => {
    const bookId = parseInt(req.params.bookId);
    const book = books.find(b => b.id === bookId);
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ message: "Book not found" });
    }
});

app.get('/users/:userId/history', (req, res) => {
    const userId = parseInt(req.params.userId);
    const user = users.find(u => u.id === userId);
    if (user) {
        const historyBooks = books.filter(b => user.history.includes(b.id));
        res.json(historyBooks);
    } else {
        res.status(404).json({ message: "User not found" });
    }
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
