const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    imageUrl: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 100
    }
}, {
    timestamps: true
})

const postModel = mongoose.model('post', postSchema);

module.exports = postModel;