import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Article, ArticleRequest, Paging } from '@app/core';
import { RestService } from '@app/core/services';
import { PageChangeEvent } from '@app/shared/paginator';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ArticleContentRendererComponent } from '@app/modules/public/shared-public-modules/article-content-renderer/article-content-renderer.component';
import { PaginatorComponent } from '@app/shared/paginator/paginator.component';
import { SideBarComponent } from '@app/shared/side-bar/side-bar.component';

@Component({
    selector: 'app-tag',
    templateUrl: './tag.component.html',
    styleUrls: ['./tag.component.scss'],
    imports: [FontAwesomeModule, ArticleContentRendererComponent, PaginatorComponent, SideBarComponent]
})
export class TagComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private restService = inject(RestService);

  public tag = '';
  public articles: Article[] = [];
  public paging: Paging = {
    currentPage: 1,
    itemsPerPage: 5,
    totalPages: 1,
  }

  

  

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.tag = params['tag'];
      this.loadArticles(this.paging);
    });
  }

  public onPageChange(event: PageChangeEvent) {
    this.paging.currentPage = event.page;
    this.loadArticles(this.paging);
  }

  private loadArticles(paging: Paging){
    const request: ArticleRequest = {
      name: this.tag,
      paging: paging
    };
    this.restService.getBlogByTagName(request).subscribe(response => {
      this.articles = response.articles;
      this.paging = response.paging;
    })
  }

}
