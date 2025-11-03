import { type App, type Plugin } from "vue";
import { CreatePostUseCase } from "../../../core/application/usecases/CreatePostUseCase";
import { AxiosPostRepositoryAdapter } from "../../../core/infrastructure/api/AxiosPostRepositoryAdapter";
import { ListPostsUseCase } from "../../../core/application/usecases/ListPostsUseCase";

export const CREATE_POST_USECASE_KEY = Symbol("CREATE_POST_USECASE_KEY");
export const LIST_POST_USECASE_KEY = Symbol("LIST_POST_USECASE_KEY");
export const POST_REPOSITORY_KEY = Symbol("POST_REPOSITORY_KEY");

const PostProviderPlugin: Plugin = {
  install(app: App, _?: Record<string, any>) {
    const repository = new AxiosPostRepositoryAdapter();
    
    app.provide(POST_REPOSITORY_KEY, repository)

    app.provide(CREATE_POST_USECASE_KEY, new CreatePostUseCase(repository))
    app.provide(LIST_POST_USECASE_KEY, new ListPostsUseCase(repository))
  },
};

export default PostProviderPlugin;
