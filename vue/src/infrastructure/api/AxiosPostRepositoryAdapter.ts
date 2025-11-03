import type { Post } from "../../domain/entities/Post";
import type { PostRepositoryPort } from "../../domain/ports/repositories/PostRepositoryPort";

import axios from "axios";

export class AxiosPostRepositoryAdapter implements PostRepositoryPort {
  async list() {
    return (await axios.get("https://jsonplaceholder.typicode.com/posts")).data
  }
  async save(post: Post) {
    await axios.post("https://jsonplaceholder.typicode.com/posts", post);
  }
}