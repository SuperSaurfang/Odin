import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Article } from '@app/core';
import { RestService } from '@app/core/services';
import { ArticleContentRendererComponent } from '@app/modules/public/shared-public-modules/article-content-renderer/article-content-renderer.component';

@Component({
    selector: 'app-page',
    templateUrl: './page.component.html',
    styleUrls: ['./page.component.scss'],
    imports: [ArticleContentRendererComponent]
})
export class PageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private restService = inject(RestService);

  public article: Article = { categories: [], tags: [] };

  

  

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.restService.getPage(params['title']).subscribe(response => {
        this.article = response;
      });
    });
  }

}
