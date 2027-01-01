import { Component, OnInit, inject, signal } from '@angular/core';
import { Article } from '@app/core/models';
import { ActivatedRoute } from '@angular/router';
import { RestService } from '@app/core/services';
import { ArticleContentRendererComponent } from '@app/modules/public/shared-public-modules/article-content-renderer/article-content-renderer.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommentsComponent } from '@app/shared/comments/comments.component';

@Component({
    selector: 'app-article',
    templateUrl: './article.component.html',
    styleUrls: ['./article.component.scss'],
    imports: [ArticleContentRendererComponent, FontAwesomeModule, CommentsComponent]
})
export class ArticleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private restService = inject(RestService);

  public article = signal<Article>({ categories: [], tags: [] });

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.restService.getBlogByTitle(params['title']).subscribe(article => {
        this.article.set(article);
      });
    });
  }
}
