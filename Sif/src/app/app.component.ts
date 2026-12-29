import { Component, OnInit } from '@angular/core';

import { UserService } from './core/services';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: false
})
export class AppComponent implements OnInit {

  constructor() {}
  
  
  ngOnInit(): void {

  }

}
