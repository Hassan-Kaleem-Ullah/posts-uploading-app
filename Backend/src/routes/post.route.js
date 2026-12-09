const express = require('express');
const postController = require('../controllers/post.controller');
const multer = require('multer');

const router = express.Router();

const fileMiddleware = multer({

    storage: multer.memoryStorage(),
    limits: {
        fileSize: 20 * 1024 * 1024
    }

});


router.post('/upload', fileMiddleware.single('image'), postController.uploadPost);
router.get('/getPosts', postController.getPosts);

module.exports = router;