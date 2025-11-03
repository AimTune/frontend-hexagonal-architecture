<script setup lang="ts">
import { ref, inject } from "vue";
import { CreatePostUseCase } from "../../../../core/application/usecases/CreatePostUseCase";
import { CREATE_POST_USECASE_KEY } from "@/providers/PostProvider";

const createPostService = inject<CreatePostUseCase>(CREATE_POST_USECASE_KEY);

if (!createPostService) {
  throw new Error("CreatePost service not provided");
}

const title = ref("");
const body = ref("");
const userId = ref(10);

const isLoading = ref(false);
const message = ref("");

const submit = async () => {
  if (!title.value.trim() || !body.value.trim()) {
    message.value = "Please fill in all fields.";
    return;
  }

  try {
    isLoading.value = true;
    await createPostService.execute(title.value, body.value, userId.value);
    message.value = "Post created successfully 🎉";
    title.value = "";
    body.value = "";
  } catch (error: any) {
    message.value = error.message || "An error occurred while adding the post.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="create-post">
    <h1>Add New Post</h1>
    <form @submit.prevent="submit">
      <div>
        <label for="title">Title</label>
        <input
          id="title"
          v-model="title"
          type="text"
          placeholder="Enter title"
        />
      </div>

      <div>
        <label for="body">Content</label>
        <textarea
          id="body"
          v-model="body"
          rows="5"
          placeholder="Enter content"
        ></textarea>
      </div>

      <button type="submit" :disabled="isLoading">
        {{ isLoading ? "Sending..." : "Send" }}
      </button>
    </form>

    <p v-if="message" class="message">{{ message }}</p>
  </div>
</template>

<style scoped>
 .create-post {
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
}
label {
  font-weight: bold;
}
input,
textarea {
  width: 100%;
  padding: 8px 0px;
  border-radius: 4px;
  border: 1px solid #ccc;
}
button {
  padding: 8px 16px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  box-sizing: border-box;
}
button:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
}
.message {
  margin-top: 8px;
  color: #333;
}
</style>
