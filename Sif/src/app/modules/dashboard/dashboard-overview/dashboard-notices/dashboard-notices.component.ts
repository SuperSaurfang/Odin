import { Component, OnInit } from '@angular/core';
import { DashboardItemComponent } from '@app/core/baseClass';

@Component({
    selector: 'app-dashboard-notices',
    templateUrl: './dashboard-notices.component.html',
    styleUrls: ['./dashboard-notices.component.scss']
})
export class DashboardNoticesComponent extends DashboardItemComponent implements OnInit {

  

  ngOnInit() {
  }

}
