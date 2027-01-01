import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { RestService } from '@app/core/services/rest/rest.service';
import { SearchRequest, SearchResult } from '@app/core/models';

const DEFAULF_SEARCH_REQUEST: SearchRequest = {
  term: '',
  start: null,
  end: null,
  isTextSearch: true,
  isTitleSearch: false,
  isTagSearch: false,
  isCategorySearch: false,
};

@Injectable()
export class SearchService {
  private router = inject(Router);
  private restService = inject(RestService);

  private readonly searchRequest = signal<SearchRequest>(DEFAULF_SEARCH_REQUEST);
  private readonly searchResult = signal<SearchResult>({
    articles: [],
    categoryList: [],
    tagList: []
  });

  

  

  /**
   * Search initialization with search term and redirect to search result view
   * @param searchTerm the searchterm
   */
  public initSearch(searchTerm: string) {
    this.searchRequest.set({ ...DEFAULF_SEARCH_REQUEST, term: searchTerm });
    this.restService.postSearch(this.searchRequest()).subscribe(result => {
      this.searchResult.set(result);
    });
    this.router.navigate(['/search']);
  }

  public search(request: SearchRequest) {
    this.searchRequest.set(request);
    this.restService.postSearch(this.searchRequest()).subscribe(result => {
      this.searchResult.set(result);
    });
  }

  public getSearchRequest(): SearchRequest {
    // if the user reloads the search view page the search request object is set to default value
    // in this case user will be redirected to default view
    if (this.searchRequest().term === '') {
      this.router.navigate(['/blog']);
    }
    return this.searchRequest();
  }

  public getSearchResult() {
    return this.searchResult.asReadonly();
  }
}
