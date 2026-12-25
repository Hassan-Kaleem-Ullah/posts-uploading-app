const express = require('express');
const postController = require('../controllers/post.controller');
const multer = require('multer');

const router = express.Router();

const fileMiddleware = multer({

    storage: multer.memoryStorage(),
    limits: {
        fileSize: 20 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"), false);
    }
  }

});


router.post('/upload', fileMiddleware.single('image'), postController.uploadPost);
router.get('/getPosts', postController.getPosts);
router.delete('/:id', postController.deletePosts); 

module.exports = router;