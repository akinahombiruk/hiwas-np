// models/Article.js
const mongoose = require("mongoose");

const ArticleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: "Admin" },
    category: { type: String, default: "Health" },
    image: { type: String },
    datePosted: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Article", ArticleSchema);