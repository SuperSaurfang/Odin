export type SearchRequest = {
  term: string;
  start: Date | null;
  end: Date | null;
  isTextSearch: boolean;
  isTitleSearch: boolean;
  isTagSearch: boolean;
  isCategorySearch: boolean;
}
