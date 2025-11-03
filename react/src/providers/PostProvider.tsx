import React, { createContext, useContext } from "react";
import { CreatePost } from "../../../core/application/usecases/CreatePost";
import { ListPosts } from "../../../core/application/usecases/ListPosts";
import { AxiosPostRepositoryAdapter } from "../../../core/infrastructure/api/AxiosPostRepositoryAdapter";

const postRepository = new AxiosPostRepositoryAdapter();
const createPostUseCase = new CreatePost(postRepository);
const listPostsUseCase = new ListPosts(postRepository);

interface PostContextType {
  createPost: CreatePost;
  listPosts: ListPosts;
}

const PostContext = createContext<PostContextType | null>(null);

export const PostProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <PostContext.Provider value={{ createPost: createPostUseCase, listPosts: listPostsUseCase }}>
    {children}
  </PostContext.Provider>
);

export function useCreatePost() {
  const context = useContext(PostContext);
  if (!context) throw new Error("useCreatePost must be used within PostProvider");
  return context.createPost;
}

export function useListPosts() {
  const context = useContext(PostContext);
  if (!context) throw new Error("useListPosts must be used within PostProvider");
  return context.listPosts;
}