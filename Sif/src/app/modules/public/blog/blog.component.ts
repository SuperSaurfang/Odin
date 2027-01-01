import { Component, OnInit, inject, signal } from '@angular/core';
import { Article, Paging } from '@app/core/models';
import { RestService } from '@app/core/services/rest/rest.service';
import { PageChangeEvent } from '@app/shared/paginator';
import { ArticleContentRendererComponent } from '@app/modules/public/shared-public-modules/article-content-renderer/article-content-renderer.component';
import { PaginatorComponent } from '@app/shared/paginator/paginator.component';
import { SideBarComponent } from '@app/shared/side-bar/side-bar.component';

@Component({
    selector: 'app-blog',
    templateUrl: './blog.component.html',
    styleUrls: ['./blog.component.scss'],
    imports: [ArticleContentRendererComponent, PaginatorComponent, SideBarComponent]
})
export class BlogComponent implements OnInit {
  private restService = inject(RestService);

  public articles = signal<Article[]>([]);
  public paging = signal<Paging>({
    currentPage: 1,
    itemsPerPage: 5,
    totalPages: 1,
  });

  ngOnInit() {
    this.loadArticles()
  }

  public onPageChange(event: PageChangeEvent) {
    this.paging.update(paging => ({ ...paging, currentPage: event.page }));
    this.loadArticles();
  }

  private loadArticles() {
    this.restService.getBlog(this.paging()).subscribe(response => {
      this.articles.set(response.articles);
      this.paging.set(response.paging);
    })
  }

}
