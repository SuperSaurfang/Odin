import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchRequest, SearchResult } from '@app/core';
import { SearchService } from '@app/core/services/search/search.service';
import { CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody } from '@app/shared/collapsible-content-box/collapsible-content-box.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CheckboxComponent } from '@app/shared/checkbox/checkbox.component';
import { ArticleResultComponent } from './article-result/article-result.component';
import { CategoryResultComponent } from './category-result/category-result.component';
import { TagResultComponent } from './tag-result/tag-result.component';

@Component({
    selector: 'app-search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.scss'],
    imports: [CollapsibleContentBoxComponent, ContentBoxHeader, FontAwesomeModule, ContentBoxBody, FormsModule, ReactiveFormsModule, CheckboxComponent, ArticleResultComponent, CategoryResultComponent, TagResultComponent]
})
export class SearchComponent implements OnInit {
  private searchService = inject(SearchService);
  private formBuilder = inject(FormBuilder);

  public readonly searchRequest = signal<SearchRequest>({
    term: '',
    start: new Date(),
    end: new Date(),
    isTextSearch: false,
    isTitleSearch: false,
    isTagSearch: false,
    isCategorySearch: false
  });

  public searchForm = this.formBuilder.group({
    term: [''],
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
    isTextSearch: [false],
    isTitleSearch: [false],
    isTagSearch: [false],
    isCategorySearch: [false],
  });

  public readonly searchResult = this.searchService.getSearchResult();

  ngOnInit() {
    this.searchRequest.set(this.searchService.getSearchRequest());
    this.searchForm.setValue(this.searchRequest());
  }

  public onStartSearch() {
    const searchRequest = this.searchForm.value as SearchRequest;
    this.searchService.search(searchRequest);
  }

}
