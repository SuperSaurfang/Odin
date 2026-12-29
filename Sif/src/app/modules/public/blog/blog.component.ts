import { Component, OnInit, inject } from '@angular/core';
import { Article, Paging } from 'src/app/core/models';
import { RestService } from 'src/app/core/services/rest/rest.service';
import { PageChangeEvent } from 'src/app/shared/paginator';
import { ArticleContentRendererComponent } from '../shared-public-modules/article-content-renderer/article-content-renderer.component';
import { PaginatorComponent } from '../../../shared/paginator/paginator.component';
import { SideBarComponent } from '../../../shared/side-bar/side-bar.component';

@Component({
    selector: 'app-blog',
    templateUrl: './blog.component.html',
    styleUrls: ['./blog.component.scss'],
    imports: [ArticleContentRendererComponent, PaginatorComponent, SideBarComponent]
})
export class BlogComponent implements OnInit {
  private restService = inject(RestService);

  public articles: Article[] = [];
  public paging: Paging = {
    currentPage: 1,
    itemsPerPage: 5,
    totalPages: 1,
  }

  

  

  ngOnInit() {
    this.loadArticles()
  }

  public onPageChange(event: PageChangeEvent) {
    this.paging.currentPage = event.page;
    this.loadArticles();
  }

  private loadArticles() {
    this.restService.getBlog(this.paging).subscribe(response => {
      this.articles = response.articles;
      this.paging = response.paging;
    })
  }

}
