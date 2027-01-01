import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-dashboard-navbar',
    templateUrl: './dashboard-navbar.component.html',
    styleUrls: ['./dashboard-navbar.component.scss'],
    imports: [FontAwesomeModule, RouterLink, RouterLinkActive]
})
export class DashboardNavbarComponent implements OnInit {

  

  ngOnInit() {
  }

}
