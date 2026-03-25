// src/pages/AdminDashboard.js
import React, { useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);

    const submit = async e => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", title);
        formData.append("content", content);
        if (image) formData.append("image", image);

        await axios.post("http://localhost:5000/api/admin/article", formData);
        alert("Article posted!");
        setTitle(""); setContent(""); setImage(null);
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-serif mb-4">Admin Dashboard</h1>
            <form onSubmit={submit} className="flex flex-col gap-4">
                <input className="border p-2" value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
                <textarea className="border p-2" value={content} onChange={e => setContent(e.target.value)} placeholder="Content" rows={6} required />
                <input type="file" onChange={e => setImage(e.target.files[0])} />
                <button className="bg-blue-600 text-white p-2" type="submit">Post Article</button>
            </form>
        </div>
    );
}