export type Category = {
  categoryId: number;
  name: string;
  description: string;
  articleCount: number;
  parent?: Category;
}
