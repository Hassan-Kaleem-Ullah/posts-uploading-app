const postModel = require("../models/post.model");
const uploadFile = require("../services/storage.service");

async function uploadPost(req, res) {
  try {
    const { caption } = req.body;
    const file = req.file;

    if (
      typeof caption !== "string" ||
      !caption.trim() ||
      caption.trim().length > 100
    ) {
      return res.status(400).json({
        msg: "Caption must be between 1 and 100 characters",
      });
    }

    if (!file) {
      return res.status(400).json({
        msg: "Image is required",
      });
    }

    const response = await uploadFile(file.buffer.toString("base64"));

    await postModel.create({
      caption,
      imageUrl: response.url,
    });

    res.status(201).json({
      msg: "Post is uploaded",
    });
  } catch (error) {
    console.error("Post upload failed:", error);

    res.status(500).json({
      msg: "Something went wrong while uploading the post",
    });
  }
}

async function getPosts(req, res, next) {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);

    const skip = (page - 1) * limit;

    const posts = await postModel
      .find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPosts = await postModel.countDocuments();

    res.status(200).json({
      page,
      limit,
      totalPosts,
      totalPages: Math.ceil(totalPosts / limit),
      posts,
    });
  } catch (error) {
    next(error);
  }
}

async function deletePosts(req, res) {
  try {
    const { id } = req.params;
    const dltPost = await postModel.findByIdAndDelete(id);

    if (!dltPost) {
      return res.status(404).json({
        msg: "Post not found",
      });
    }

    res.status(200).json({
      msg: "Post deleted successfully",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      msg: 'Internal server error'
    })
  }
}

module.exports = { uploadPost, getPosts, deletePosts };
