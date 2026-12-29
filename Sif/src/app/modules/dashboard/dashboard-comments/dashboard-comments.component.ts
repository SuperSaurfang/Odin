import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-dashboard-comments',
    templateUrl: './dashboard-comments.component.html',
    styleUrls: ['./dashboard-comments.component.scss'],
    imports: [RouterOutlet]
})
export class DashboardCommentsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
