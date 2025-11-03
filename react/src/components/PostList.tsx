import React, { useState, useEffect } from "react";
import { useListPosts } from "../providers/PostProvider";
import type { Post } from "../../../core/domain/entities/Post";
import "./PostList.css";

const PostList: React.FC = () => {
  const listPostsService = useListPosts();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const fetchedPosts = await listPostsService.execute();
        setPosts(fetchedPosts || []);
      } catch (error) {
        console.error("Post list cannot be fetched:", error);
      }
    };

    fetchPosts();
  }, [listPostsService]);

  return (
    <div className="post-list">
      <h1>Post List</h1>

      {posts.length > 0 ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <h3>Title: {post.title}</h3>
              <p>Content: {post.body}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts available.</p>
      )}
    </div>
  );
};

export default PostList;
