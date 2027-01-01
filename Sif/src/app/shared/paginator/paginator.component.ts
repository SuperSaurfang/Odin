import { Component, OnInit, input, output } from '@angular/core';
import { Paging } from '@app/core/models/paging';

export enum PageChangeType {
  FirstPage,
  PreviousPage,
  NextPage,
  LastPage
}

export interface PageChangeEvent {
  page: number;
  type: PageChangeType;
}


@Component({
    selector: 'app-paginator',
    templateUrl: './paginator.component.html',
    styleUrls: ['./paginator.component.scss']
})
export class PaginatorComponent implements OnInit {

  public readonly paging = input<Paging>({
    currentPage: 1,
    totalPages: 1,
    itemsPerPage: 10
  });

  public readonly pageChange = output<PageChangeEvent>();

  

  ngOnInit() {
  }


  public firstPage() {
    const firstPage = this.paging().totalPages / this.paging().totalPages;
    this.pageChange.emit({
      page: firstPage,
      type: PageChangeType.FirstPage
    })
  }

  public lastPage() {
    this.pageChange.emit({
      page: this.paging().totalPages,
      type: PageChangeType.LastPage
    })
  }

  public goPage(page: number) {
    const paging = this.paging();
    if(page === paging.currentPage) return;

    var type = PageChangeType.PreviousPage;
    if(page > paging.currentPage) {
      type = PageChangeType.NextPage;
    }

    this.pageChange.emit({
      page: page,
      type: type
    })
  }

  public get pageIterator() {
    const pageNumbers: number[] = [];
    for (let index = 0; index < this.paging().totalPages; index++) {
      const page = index + 1;
      if(this.validatePageNumber(page)){
        pageNumbers.push(page);
      }
    }
    return pageNumbers;
  }


  private validatePageNumber(page: number) {
    const ONE = 1;
    const TWO = 2;
    let validPageNumber = 0;
    
    const paging = this.paging();
    if(paging.currentPage === ONE) {
      validPageNumber = paging.currentPage + TWO;
      if(page <= validPageNumber) {
        return true;
      }
    }

    if(paging.currentPage === paging.totalPages) {
      validPageNumber = paging.totalPages - TWO;
      if(page >= validPageNumber) {
        return true;
      }
    }

    const previousPage = paging.currentPage - ONE;
    const nextPage = paging.currentPage + ONE;
    return previousPage === page || page === paging.currentPage || nextPage === page;
  }
}
