import { Post } from "../../domain/entities/Post";
import type { PostRepositoryPort } from "../../domain/ports/repositories/PostRepositoryPort";

export class ListPosts {
    constructor(private postRepo: PostRepositoryPort) { }

    async execute() : Promise<Post[]> {
        return await this.postRepo.list()
    }
}