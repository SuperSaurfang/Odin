import { Component, OnInit, input, inject } from '@angular/core';
import { Article } from '@app/core';
import { UserService } from '@app/core/services';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { KeepHtmlPipe } from '@app/core/pipes';

type ArticleType = 'blog' | 'page';

@Component({
    selector: 'app-article-content-renderer',
    templateUrl: './article-content-renderer.component.html',
    styleUrls: ['./article-content-renderer.component.scss'],
    imports: [RouterLink, FontAwesomeModule, KeepHtmlPipe]
})
export class ArticleContentRendererComponent implements OnInit {
  private userService = inject(UserService);

  public readonly article = input<Article | undefined>(undefined);

  public readonly articleType = input<ArticleType>('blog');

  

  

  ngOnInit() {
  }

  public hasPermisson(): boolean {
    return this.userService.hasUserPermission(['admin', 'author']);
  }
}
