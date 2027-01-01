import { Article } from './article';
import { Category } from './category';
import { Tag } from './tag';

export type SearchResult = {
  articles?: Article[];
  categoryList?: Category[];
  tagList?: Tag[];
}
