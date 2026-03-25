// src/pages/ArticleDetail.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

export default function ArticleDetail() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/articles/${id}`).then(res => setArticle(res.data));
    }, [id]);

    if (!article) return <div>Loading...</div>;

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <Link to="/" className="text-blue-500 mb-4 inline-block">← Back to Home</Link>
            <h1 className="text-3xl font-serif mb-4">{article.title}</h1>
            {article.image && <img src={`http://localhost:5000/${article.image}`} alt="" className="w-full mb-4" />}
            <p className="text-gray-700">{article.content}</p>
        </div>
    );
}