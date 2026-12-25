const express = require('express');
const postRoute = require('./routes/post.route');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'

}))

app.use(express.static('public'));

app.use('/api/post', postRoute);

app.use((err, req, res, next) => {
    console.log('Hello');
    console.error(err);

    res.status(400).json({
        success: false,
        message: err.message || "Something went wrong!"
    });
});


module.exports = app;