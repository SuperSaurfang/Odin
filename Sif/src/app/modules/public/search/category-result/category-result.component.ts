import { Component, Input, OnInit } from '@angular/core';
import { Category } from 'src/app/core';
import { CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody } from '../../../../shared/collapsible-content-box/collapsible-content-box.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-category-result',
    templateUrl: './category-result.component.html',
    styleUrls: ['./category-result.component.scss'],
    imports: [CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody, FontAwesomeModule, RouterLink]
})
export class CategoryResultComponent implements OnInit {


  @Input()
  public categoryList: Category[] = [];

  constructor() { }

  ngOnInit() {
  }

}
