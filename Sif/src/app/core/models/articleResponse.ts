import { Article } from "@app/core/models/article";
import { Paging } from "@app/core/models/paging";

export type ArticleResponse = {
  articles: Article[];
  paging: Paging;
}