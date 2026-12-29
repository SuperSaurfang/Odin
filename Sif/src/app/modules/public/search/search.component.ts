import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { SearchRequest, SearchResult } from 'src/app/core';
import { SearchService } from 'src/app/core/services/search/search.service';
import { CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody } from '../../../shared/collapsible-content-box/collapsible-content-box.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CheckboxComponent } from '../../../shared/checkbox/checkbox.component';
import { ArticleResultComponent } from './article-result/article-result.component';
import { CategoryResultComponent } from './category-result/category-result.component';
import { TagResultComponent } from './tag-result/tag-result.component';

@Component({
    selector: 'app-search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.scss'],
    imports: [CollapsibleContentBoxComponent, ContentBoxHeader, FontAwesomeModule, ContentBoxBody, FormsModule, ReactiveFormsModule, CheckboxComponent, ArticleResultComponent, CategoryResultComponent, TagResultComponent]
})
export class SearchComponent implements OnInit, OnDestroy {
  private searchService = inject(SearchService);
  private formBuilder = inject(FormBuilder);

  public searchRequest: SearchRequest = new SearchRequest();

  public searchForm = this.formBuilder.group({
    term: [''],
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
    isTextSearch: [false],
    isTitleSearch: [false],
    isTagSearch: [false],
    isCategorySearch: [false],
  });

  public searchResult: SearchResult = new SearchResult();

  private subscription: Subscription;

  

  

  ngOnInit() {
    this.searchRequest = this.searchService.getSearchRequest();
    this.searchForm.setValue(this.searchRequest);
    this.subscription = this.searchService.getSearchResult().subscribe(result => {
      this.searchResult = result;
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  public onStartSearch() {
    const searchRequest = this.searchForm.value as SearchRequest;
    this.searchService.search(searchRequest);
  }

}
