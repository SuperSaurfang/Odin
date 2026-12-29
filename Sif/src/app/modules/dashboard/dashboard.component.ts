import { Component, OnInit } from '@angular/core';
import { ApplicationBarComponent } from '../../shared/application-bar/application-bar.component';
import { DashboardNavbarComponent } from './dashboard-navbar/dashboard-navbar.component';
import { DashboardNotificationComponent } from './dashboard-notification/dashboard-notification.component';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    imports: [ApplicationBarComponent, DashboardNavbarComponent, DashboardNotificationComponent, RouterOutlet]
})
export class DashboardComponent implements OnInit {

  

  ngOnInit() {
  }

}
