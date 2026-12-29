import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Article } from 'src/app/core';
import { RestService } from 'src/app/core/services';
import { ArticleContentRendererComponent } from '../shared-public-modules/article-content-renderer/article-content-renderer.component';

@Component({
    selector: 'app-page',
    templateUrl: './page.component.html',
    styleUrls: ['./page.component.scss'],
    imports: [ArticleContentRendererComponent]
})
export class PageComponent implements OnInit {
  public article: Article;

  constructor(private route: ActivatedRoute, private restService: RestService) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.restService.getPage(params['title']).subscribe(response => {
        this.article = response;
      });
    });
  }

}
