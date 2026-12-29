import { Component, OnInit } from '@angular/core';
import { SideBarSearchComponent } from './side-bar-search/side-bar-search.component';
import { SideBarMetaComponent } from './side-bar-meta/side-bar-meta.component';

@Component({
    selector: 'app-side-bar',
    templateUrl: './side-bar.component.html',
    styleUrls: ['./side-bar.component.scss'],
    imports: [SideBarSearchComponent, SideBarMetaComponent]
})
export class SideBarComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
