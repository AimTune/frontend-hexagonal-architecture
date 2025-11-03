import { Post } from "../../domain/entities/Post";
import type { PostRepositoryPort } from "../../domain/ports/repositories/PostRepositoryPort";

export class CreatePostUseCase {
    constructor(private postRepo: PostRepositoryPort) { }

    async execute(title: string, body: string, userId: number) {
        if (title.trim().length <= 0) throw new Error("Title can't be empty");
        if (body.trim().length <= 0) throw new Error("Body can't be empty");
        await this.postRepo.save(new Post(title, body, userId));
    }
}