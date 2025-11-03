import React, { createContext, useContext } from "react";
import { CreatePostUseCase } from "../../../core/application/usecases/CreatePostUseCase";
import { ListPostsUseCase } from "../../../core/application/usecases/ListPostsUseCase";
import { AxiosPostRepositoryAdapter } from "../../../core/infrastructure/api/AxiosPostRepositoryAdapter";

const postRepository = new AxiosPostRepositoryAdapter();
const createPostUseCase = new CreatePostUseCase(postRepository);
const listPostsUseCase = new ListPostsUseCase(postRepository);

interface PostContextType {
  createPost: CreatePostUseCase;
  listPosts: ListPostsUseCase;
}

export const PostContext = createContext<PostContextType | null>(null);

export const PostProvider: React.FC<{ children: React.ReactNode; }> = ({ children }) => (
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