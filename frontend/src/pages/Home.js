// src/pages/Home.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
    const [articles, setArticles] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:5000/api/articles").then(res => setArticles(res.data));
    }, []);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-4xl font-serif mb-6">Health News</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map(a => (
                    <Link key={a._id} to={`/article/${a._id}`}>
                        <div className="border p-4 hover:shadow-lg">
                            {a.image && <img src={`http://localhost:5000/${a.image}`} alt="" className="w-full h-48 object-cover mb-2" />}
                            <h2 className="text-xl font-semibold font-serif">{a.title}</h2>
                            <p className="text-sm text-gray-500">{new Date(a.datePosted).toLocaleDateString()}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}