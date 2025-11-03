import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from "@testing-library/react";

import CreatePostForm from "../components/CreatePostForm";
import { PostContext } from "../providers/PostProvider";

import { CreatePostUseCase } from "../../../core/application/usecases/CreatePostUseCase";
import { MockPostRepositoryAdapter } from "../../../core/infrastructure/mock/MockPostRepositoryAdapter";
import { ListPostsUseCase } from "../../../core/application/usecases/ListPostsUseCase";

describe("Create Post Component", () => {
  it("creates post on submit", async () => {
    const repository = new MockPostRepositoryAdapter()
    const createPostUseCase = new CreatePostUseCase(repository);
    const listPostsUseCase = new ListPostsUseCase(repository);

    render(
      <PostContext.Provider value={{ createPost: createPostUseCase, listPosts: listPostsUseCase }}>
         <CreatePostForm />
      </PostContext.Provider>
       
    );

    screen.debug(); 

    fireEvent.change(screen.getByPlaceholderText("Enter title"), { target: { value: "New Post Title" } });
    fireEvent.change(screen.getByPlaceholderText("Enter content"), { target: { value: "This is the post content" } });
    fireEvent.click(screen.getByText("Send"));

    expect(repository.savedPosts.length).toBe(1);
  })
});