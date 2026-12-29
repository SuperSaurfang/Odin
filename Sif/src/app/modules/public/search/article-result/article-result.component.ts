import { Component, Input, OnInit } from '@angular/core';
import { Article } from 'src/app/core';
import { CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody } from '../../../../shared/collapsible-content-box/collapsible-content-box.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-article-result',
    templateUrl: './article-result.component.html',
    styleUrls: ['./article-result.component.scss'],
    imports: [CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody, FontAwesomeModule, RouterLink]
})
export class ArticleResultComponent implements OnInit {

  @Input()
  public articles: Article[] = [];

  constructor() { }

  ngOnInit() {
  }

}
