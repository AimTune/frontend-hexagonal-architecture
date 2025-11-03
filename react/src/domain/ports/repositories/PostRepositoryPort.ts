import type { Post } from "../../entities/Post";

export interface PostRepositoryPort {
  list(): Promise<Post[]>;
  save(post: Post): Promise<void>;
}