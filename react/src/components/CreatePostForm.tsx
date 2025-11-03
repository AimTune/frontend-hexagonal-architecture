import React, { useState } from "react";
import { useCreatePost } from "../providers/PostProvider";
import "./CreatePostForm.css";

const CreatePostForm: React.FC = () => {
  const createPostService = useCreatePost();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !body.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }

    try {
      setIsLoading(true);
      await createPostService.execute(title, body, userId);
      setMessage("Post created successfully 🎉");
      setTitle("");
      setBody("");
    } catch (error: any) {
      setMessage(error.message || "An error occurred while adding the post.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-post">
      <h1>Add New Post</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Enter title"
          />
        </div>

        <div>
          <label htmlFor="body">Content</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={5}
            placeholder="Enter content"
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default CreatePostForm;
