import { Component, OnInit, input, inject } from '@angular/core';
import { Article } from 'src/app/core';
import { UserService } from 'src/app/core/services';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { KeepHtmlPipe } from 'src/app/core/pipes';

type ArticleType = 'blog' | 'page';

@Component({
    selector: 'app-article-content-renderer',
    templateUrl: './article-content-renderer.component.html',
    styleUrls: ['./article-content-renderer.component.scss'],
    imports: [RouterLink, FontAwesomeModule, KeepHtmlPipe]
})
export class ArticleContentRendererComponent implements OnInit {
  private userService = inject(UserService);

  public readonly article = input<Article>(undefined);

  public readonly articleType = input<ArticleType>('blog');

  

  

  ngOnInit() {
  }

  public hasPermisson(): boolean {
    return this.userService.hasUserPermission(['admin', 'author']);
  }
}
