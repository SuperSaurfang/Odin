import { Component, OnInit, inject } from '@angular/core';
import { Article } from 'src/app/core/models';
import { ActivatedRoute } from '@angular/router';
import { RestService } from 'src/app/core/services';
import { ArticleContentRendererComponent } from '../shared-public-modules/article-content-renderer/article-content-renderer.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommentsComponent } from '../../../shared/comments/comments.component';

@Component({
    selector: 'app-article',
    templateUrl: './article.component.html',
    styleUrls: ['./article.component.scss'],
    imports: [ArticleContentRendererComponent, FontAwesomeModule, CommentsComponent]
})
export class ArticleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private restService = inject(RestService);

  public article: Article;

  

  

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.restService.getBlogByTitle(params['title']).subscribe(article => {
        this.article = article;
      });
    });
  }
}
