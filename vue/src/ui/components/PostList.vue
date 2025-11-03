<script setup lang="ts">
import { ref, onMounted, inject } from "vue";
import { ListPostsUseCase } from "../../../../core/application/usecases/ListPostsUseCase";
import { LIST_POST_USECASE_KEY } from "@/providers/PostProvider";
import type { Post } from "../../../../core/domain/entities/Post";

const service = inject<ListPostsUseCase>(LIST_POST_USECASE_KEY);

if (!service) {
  throw new Error("ListPosts service not provided");
}

const posts = ref<Post[]>([]);

onMounted(async () => {
  try {
    posts.value = await service?.execute() || [];
  } catch (error) {
    console.error("Post listesi alınamadı:", error);
  }
});
</script>

<template>
  <div>
    <h1>Post List</h1>

    <ul v-if="posts.length">
      <li v-for="post in posts" :key="post.id">
        <h3>Title: {{ post.title }}</h3>
        <p>Content: {{ post.body }}</p>
      </li>
    </ul>

    <p v-else>No posts available.</p>
  </div>
</template>

<style scoped>
ul {
  margin: 16px;
  margin-left: 32px;
  display: inline-block;
}
h1 {
  margin-bottom: 16px;
  text-align: center;
}
li {
  margin-bottom: 12px;
}
</style>
