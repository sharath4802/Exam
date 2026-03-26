const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Temporary storage (array)
let users = [];

// Register API
app.post('/register', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).send("Please fill all fields");
    }

    const user = { name, email };
    users.push(user);

    console.log("New User:", user);

    res.send("Registration Successful!");
});

// Get all users
app.get('/users', (req, res) => {
    res.json(users);
});
app.get('/', (req, res) => {
    res.send("Server is running successfully 🚀");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});