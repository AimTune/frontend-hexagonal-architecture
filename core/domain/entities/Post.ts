export class Post {
  id: number | undefined;

  constructor(public title: string, public body: string, public userId: number) { }
}