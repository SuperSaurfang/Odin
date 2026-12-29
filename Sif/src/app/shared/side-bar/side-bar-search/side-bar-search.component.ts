import { Component, OnInit, inject } from '@angular/core';
import { SearchService } from 'src/app/core/services/search/search.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-side-bar-search',
    templateUrl: './side-bar-search.component.html',
    styleUrls: ['./side-bar-search.component.scss'],
    imports: [FormsModule]
})
export class SideBarSearchComponent implements OnInit {
  private searchService = inject(SearchService);


  public term = '';

  
  

  ngOnInit() {
  }

  startSearch() {
    if (this.term) {
      this.searchService.initSearch(this.term);
    }
  }
}
