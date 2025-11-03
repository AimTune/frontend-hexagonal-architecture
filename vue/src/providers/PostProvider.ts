import { type App, type Plugin } from "vue";
import { CreatePost } from "@/application/usecases/CreatePost";
import { AxiosPostRepositoryAdapter } from "@/infrastructure/api/AxiosPostRepositoryAdapter";
import { ListPosts } from "@/application/usecases/ListPosts";

export const CREATE_POST_USECASE_KEY = Symbol("CREATE_POST_USECASE_KEY");
export const LIST_POST_USECASE_KEY = Symbol("LIST_POST_USECASE_KEY");
export const POST_REPOSITORY_KEY = Symbol("POST_REPOSITORY_KEY");

const PostProviderPlugin: Plugin = {
  install(app: App, _?: Record<string, any>) {
    const repository = new AxiosPostRepositoryAdapter();
    
    app.provide(POST_REPOSITORY_KEY, repository)

    app.provide(CREATE_POST_USECASE_KEY, new CreatePost(repository))
    app.provide(LIST_POST_USECASE_KEY, new ListPosts(repository))
  },
};

export default PostProviderPlugin;
