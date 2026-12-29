import { Component, Input, OnInit } from '@angular/core';
import { Tag } from 'src/app/core';
import { CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody } from '../../../../shared/collapsible-content-box/collapsible-content-box.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-tag-result',
    templateUrl: './tag-result.component.html',
    styleUrls: ['./tag-result.component.scss'],
    imports: [CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody, FontAwesomeModule, RouterLink]
})
export class TagResultComponent implements OnInit {

  @Input()
  public tagList: Tag[] = [];

  constructor() { }

  ngOnInit() {
  }

}
