// routes/articleRoutes.js
const express = require("express");
const router = express.Router();
const Article = require("../models/Article");

// Get all articles
router.get("/", async (req, res) => {
    const articles = await Article.find().sort({ datePosted: -1 });
    res.json(articles);
});

// Get single article
router.get("/:id", async (req, res) => {
    const article = await Article.findById(req.params.id);
    res.json(article);
});

module.exports = router;