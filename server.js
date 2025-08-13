const express = require('express');
const app = express();

// route
app.get('/', (req, res) => {
    res.send('Hello from Express.js!');
});

// server listen
app.listen(3000, () => {
    console.log('Express server running on port 3000');
});