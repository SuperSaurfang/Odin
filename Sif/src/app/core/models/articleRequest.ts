import { Paging } from "@app/core/models/paging";

export type ArticleRequest = {
  name: string;
  paging: Paging;
}