import { Component, OnInit } from '@angular/core';
import { ApplicationBarComponent } from '@app/shared/application-bar/application-bar.component';
import { DashboardNavbarComponent } from './dashboard-navbar/dashboard-navbar.component';
import { DashboardNotificationComponent } from './dashboard-notification/dashboard-notification.component';
import { RouterOutlet } from '@angular/router';
import { RestPostsService, NotificationService, RestCommentService, ArticleFilterService, TagService, CategoryService, RestTagService, RestCategoryService } from './services';
import { ImageUploadService } from '@app/core/services';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    imports: [ApplicationBarComponent, DashboardNavbarComponent, DashboardNotificationComponent, RouterOutlet],
    providers: [
      NotificationService,
      RestPostsService,
      RestCommentService,
      ArticleFilterService,
      TagService,
      RestTagService,
      CategoryService,
      RestCategoryService,
      ImageUploadService,
    ]
})
export class DashboardComponent implements OnInit {

  

  ngOnInit() {
  }

}
