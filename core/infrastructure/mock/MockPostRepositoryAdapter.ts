import type { Post } from "../../domain/entities/Post";
import type { PostRepositoryPort } from "../../domain/ports/repositories/PostRepositoryPort";

export class MockPostRepositoryAdapter implements PostRepositoryPort {
    savedPosts: Post[] = [];

    async save(post: Post): Promise<void> {
        this.savedPosts.push(post);
    }

    async list(): Promise<Post[]> {
        return this.savedPosts;
    }
}