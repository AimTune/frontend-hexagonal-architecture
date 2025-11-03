import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CreatePostForm from '@/ui/components/CreatePostForm.vue';

import { CREATE_POST_USECASE_KEY } from "@/providers/PostProvider";
import { MockPostRepositoryAdapter } from '../../../core/infrastructure/mock/MockPostRepositoryAdapter';
import { CreatePostUseCase } from '../../../core/application/usecases/CreatePostUseCase';

describe('Create Post Component', () => {
  it("creates post on submit", async () => {
    const repository = new MockPostRepositoryAdapter();
    const createPost = new CreatePostUseCase(repository);

    const wrapper = mount(
      CreatePostForm,
      {
        global: {
          provide: {
            [CREATE_POST_USECASE_KEY]: createPost
          }
        }
      });

    await wrapper.find('input[placeholder="Enter title"]').setValue("New Post");
    await wrapper.find('textarea[placeholder="Enter content"]').setValue("This is a new post.");
    await wrapper.find("form").trigger("submit.prevent");

    expect(repository.savedPosts.length).toBe(1);
  });
});